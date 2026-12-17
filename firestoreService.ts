import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type {
  ChatMessage,
  ChatSession,
  ChatTopic,
  DailyHealthLog,
  DietPreference,
  HealthRecord,
  HealthRecordType,
  MedicineReminder,
  MedicineStatus,
  SupportedLanguage,
  UserProfile,
} from '../types';

export function getTodayDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getLast7DateKeys(): string[] {
  const keys: string[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    keys.push(`${y}-${m}-${day}`);
  }
  return keys;
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      uid: String(data.uid || uid),
      displayName: String(data.displayName || 'HealthAI User'),
      email: String(data.email || ''),
      preferredLanguage: data.preferredLanguage === 'te' ? 'te' : 'en',
      dietPreference: (data.dietPreference as DietPreference) || 'veg',
      consentAccepted: Boolean(data.consentAccepted),
      consentAcceptedAt: typeof data.consentAcceptedAt === 'string' ? data.consentAcceptedAt : undefined,
      notificationsEnabled: Boolean(data.notificationsEnabled),
      ageGroup: typeof data.ageGroup === 'string' ? data.ageGroup : undefined,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function createUserProfileWithConsent(params: {
  uid: string;
  displayName: string;
  email: string;
  preferredLanguage: SupportedLanguage;
  dietPreference?: DietPreference;
}): Promise<void> {
  const path = `users/${params.uid}`;
  try {
    await setDoc(doc(db, 'users', params.uid), {
      uid: params.uid,
      displayName: params.displayName.trim().slice(0, 120) || 'HealthAI User',
      email: params.email.trim().slice(0, 200),
      preferredLanguage: params.preferredLanguage,
      dietPreference: params.dietPreference || 'veg',
      consentAccepted: true,
      consentAcceptedAt: new Date().toISOString().slice(0, 40),
      notificationsEnabled: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateUserProfileSettings(
  uid: string,
  updates: {
    displayName?: string;
    preferredLanguage?: SupportedLanguage;
    dietPreference?: DietPreference;
    notificationsEnabled?: boolean;
  }
): Promise<void> {
  const path = `users/${uid}`;
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (typeof updates.displayName === 'string') {
    payload.displayName = updates.displayName.trim().slice(0, 120) || 'HealthAI User';
  }
  if (updates.preferredLanguage === 'en' || updates.preferredLanguage === 'te') {
    payload.preferredLanguage = updates.preferredLanguage;
  }
  if (updates.dietPreference) {
    payload.dietPreference = updates.dietPreference;
  }
  if (typeof updates.notificationsEnabled === 'boolean') {
    payload.notificationsEnabled = updates.notificationsEnabled;
  }

  try {
    await updateDoc(doc(db, 'users', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// Medicine Reminders
export async function listMedicineReminders(uid: string): Promise<MedicineReminder[]> {
  const path = `users/${uid}/medicines`;
  try {
    const q = query(
      collection(db, 'users', uid, 'medicines'),
      where('uid', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          uid: String(data.uid),
          name: String(data.name || ''),
          schedule: String(data.schedule || ''),
          reminderTime: String(data.reminderTime || '08:00'),
          status: (data.status as MedicineStatus) || 'pending',
          lastActionDate: String(data.lastActionDate || getTodayDateKey()),
          notes: typeof data.notes === 'string' ? data.notes : undefined,
        };
      })
      .sort((a, b) => a.reminderTime.localeCompare(b.reminderTime));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addMedicineReminder(
  uid: string,
  input: { name: string; schedule: string; reminderTime: string; notes?: string }
): Promise<string> {
  const path = `users/${uid}/medicines`;
  const newRef = doc(collection(db, 'users', uid, 'medicines'));
  const payload: Record<string, unknown> = {
    uid,
    name: input.name.trim().slice(0, 120),
    schedule: input.schedule.trim().slice(0, 200),
    reminderTime: input.reminderTime.trim().slice(0, 5),
    status: 'pending',
    lastActionDate: getTodayDateKey(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (input.notes && input.notes.trim()) {
    payload.notes = input.notes.trim().slice(0, 300);
  }
  try {
    await setDoc(newRef, payload);
    return newRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateMedicineReminder(
  uid: string,
  medicineId: string,
  input: { name: string; schedule: string; reminderTime: string; notes?: string; status: MedicineStatus }
): Promise<void> {
  const path = `users/${uid}/medicines/${medicineId}`;
  const payload: Record<string, unknown> = {
    name: input.name.trim().slice(0, 120),
    schedule: input.schedule.trim().slice(0, 200),
    reminderTime: input.reminderTime.trim().slice(0, 5),
    status: input.status,
    lastActionDate: getTodayDateKey(),
    updatedAt: serverTimestamp(),
  };
  if (input.notes !== undefined) {
    payload.notes = input.notes.trim().slice(0, 300);
  }
  try {
    await updateDoc(doc(db, 'users', uid, 'medicines', medicineId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateMedicineStatus(
  uid: string,
  medicineId: string,
  status: MedicineStatus
): Promise<void> {
  const path = `users/${uid}/medicines/${medicineId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'medicines', medicineId), {
      status,
      lastActionDate: getTodayDateKey(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteMedicineReminder(uid: string, medicineId: string): Promise<void> {
  const path = `users/${uid}/medicines/${medicineId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'medicines', medicineId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Daily Health Tracker
export async function listRecentDailyLogs(uid: string): Promise<DailyHealthLog[]> {
  const path = `users/${uid}/dailyLogs`;
  try {
    const q = query(
      collection(db, 'users', uid, 'dailyLogs'),
      where('uid', '==', uid),
      limit(60)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          uid: String(data.uid),
          dateKey: String(data.dateKey),
          waterGlasses: Number(data.waterGlasses || 0),
          sleepHours: Number(data.sleepHours || 0),
          exerciseMinutes: Number(data.exerciseMinutes || 0),
          steps: Number(data.steps || 0),
          habitsCompleted: Array.isArray(data.habitsCompleted)
            ? data.habitsCompleted.slice(0, 10).map(String)
            : [],
        };
      })
      .sort((a, b) => b.dateKey.localeCompare(a.dateKey))
      .slice(0, 14);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveDailyHealthLog(
  uid: string,
  log: Omit<DailyHealthLog, 'id' | 'uid'>
): Promise<void> {
  const path = `users/${uid}/dailyLogs/${log.dateKey}`;
  const ref = doc(db, 'users', uid, 'dailyLogs', log.dateKey);
  try {
    const existing = await getDoc(ref);
    const clampedData = {
      waterGlasses: Math.max(0, Math.min(30, Math.round(log.waterGlasses))),
      sleepHours: Math.max(0, Math.min(24, Number(log.sleepHours.toFixed(1)))),
      exerciseMinutes: Math.max(0, Math.min(600, Math.round(log.exerciseMinutes))),
      steps: Math.max(0, Math.min(100000, Math.round(log.steps))),
      habitsCompleted: log.habitsCompleted.slice(0, 10).map((h) => h.slice(0, 60)),
      updatedAt: serverTimestamp(),
    };

    if (existing.exists()) {
      await updateDoc(ref, clampedData);
    } else {
      await setDoc(ref, {
        uid,
        dateKey: log.dateKey,
        ...clampedData,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Health Records
export async function listHealthRecords(uid: string): Promise<HealthRecord[]> {
  const path = `users/${uid}/healthRecords`;
  try {
    const q = query(
      collection(db, 'users', uid, 'healthRecords'),
      where('uid', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          uid: String(data.uid),
          title: String(data.title || ''),
          recordType: (data.recordType as HealthRecordType) || 'other',
          recordDate: String(data.recordDate || getTodayDateKey()),
          provider: typeof data.provider === 'string' ? data.provider : undefined,
          notes: String(data.notes || ''),
          attachmentName: typeof data.attachmentName === 'string' ? data.attachmentName : undefined,
        };
      })
      .sort((a, b) => b.recordDate.localeCompare(a.recordDate));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addHealthRecord(
  uid: string,
  input: {
    title: string;
    recordType: HealthRecordType;
    recordDate: string;
    provider?: string;
    notes: string;
    attachmentName?: string;
  }
): Promise<string> {
  const path = `users/${uid}/healthRecords`;
  const newRef = doc(collection(db, 'users', uid, 'healthRecords'));
  const payload: Record<string, unknown> = {
    uid,
    title: input.title.trim().slice(0, 160),
    recordType: input.recordType,
    recordDate: input.recordDate,
    notes: input.notes.trim().slice(0, 2000),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (input.provider && input.provider.trim()) {
    payload.provider = input.provider.trim().slice(0, 120);
  }
  if (input.attachmentName && input.attachmentName.trim()) {
    payload.attachmentName = input.attachmentName.trim().slice(0, 160);
  }
  try {
    await setDoc(newRef, payload);
    return newRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteHealthRecord(uid: string, recordId: string): Promise<void> {
  const path = `users/${uid}/healthRecords/${recordId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'healthRecords', recordId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Chat Sessions & Messages
export async function listChatSessions(uid: string): Promise<ChatSession[]> {
  const path = `users/${uid}/chatSessions`;
  try {
    const q = query(
      collection(db, 'users', uid, 'chatSessions'),
      where('uid', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const updatedAtMs =
          typeof data.updatedAt?.toMillis === 'function' ? data.updatedAt.toMillis() : 0;
        return {
          updatedAtMs,
          session: {
            id: d.id,
            uid: String(data.uid),
            title: String(data.title || 'Health Chat'),
            topic: (data.topic as ChatTopic) || 'general',
            language: (data.language === 'te' ? 'te' : 'en') as SupportedLanguage,
            lastMessagePreview: String(data.lastMessagePreview || ''),
          },
        };
      })
      .sort((a, b) => b.updatedAtMs - a.updatedAtMs)
      .slice(0, 25)
      .map((item) => item.session);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function loadChatMessages(uid: string, sessionId: string): Promise<ChatMessage[]> {
  const path = `users/${uid}/chatSessions/${sessionId}/messages`;
  try {
    const q = query(
      collection(db, 'users', uid, 'chatSessions', sessionId, 'messages'),
      where('uid', '==', uid),
      limit(150)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const createdAtMs =
          typeof data.createdAt?.toMillis === 'function' ? data.createdAt.toMillis() : 0;
        return {
          createdAtMs,
          msg: {
            id: d.id,
            role: (data.role === 'assistant' ? 'assistant' : 'user') as 'user' | 'assistant',
            text: String(data.text || ''),
            topic: (data.topic as ChatTopic) || 'general',
            timestamp: '',
            isEmergency: Boolean(data.isEmergency),
          },
        };
      })
      .sort((a, b) => a.createdAtMs - b.createdAtMs)
      .slice(-100)
      .map((item) => item.msg);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createOrUpdateChatSession(params: {
  uid: string;
  sessionId?: string;
  title: string;
  topic: ChatTopic;
  language: SupportedLanguage;
  lastMessagePreview: string;
}): Promise<string> {
  const sessionId = params.sessionId || doc(collection(db, 'users', params.uid, 'chatSessions')).id;
  const path = `users/${params.uid}/chatSessions/${sessionId}`;
  const ref = doc(db, 'users', params.uid, 'chatSessions', sessionId);
  try {
    if (params.sessionId) {
      await updateDoc(ref, {
        title: params.title.trim().slice(0, 120) || 'Health Chat',
        topic: params.topic,
        language: params.language,
        lastMessagePreview: params.lastMessagePreview.trim().slice(0, 240),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid: params.uid,
        title: params.title.trim().slice(0, 120) || 'Health Chat',
        topic: params.topic,
        language: params.language,
        lastMessagePreview: params.lastMessagePreview.trim().slice(0, 240),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return sessionId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveChatMessageToSession(params: {
  uid: string;
  sessionId: string;
  role: 'user' | 'assistant';
  text: string;
  topic: ChatTopic;
  isEmergency: boolean;
}): Promise<void> {
  const path = `users/${params.uid}/chatSessions/${params.sessionId}/messages`;
  const msgRef = doc(collection(db, 'users', params.uid, 'chatSessions', params.sessionId, 'messages'));
  try {
    await setDoc(msgRef, {
      uid: params.uid,
      role: params.role,
      text: params.text.slice(0, 12000),
      topic: params.topic,
      isEmergency: params.isEmergency,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteChatSession(uid: string, sessionId: string): Promise<void> {
  const path = `users/${uid}/chatSessions/${sessionId}`;
  try {
    const msgsSnap = await getDocs(
      query(
        collection(db, 'users', uid, 'chatSessions', sessionId, 'messages'),
        where('uid', '==', uid),
        limit(200)
      )
    );
    const batch = writeBatch(db);
    msgsSnap.docs.forEach((m) => batch.delete(m.ref));
    batch.delete(doc(db, 'users', uid, 'chatSessions', sessionId));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Complete Account Data Deletion
export async function deleteAllUserFirestoreData(uid: string): Promise<void> {
  const subcollections = ['medicines', 'dailyLogs', 'healthRecords'] as const;
  for (const sub of subcollections) {
    const path = `users/${uid}/${sub}`;
    try {
      const snap = await getDocs(query(collection(db, 'users', uid, sub), where('uid', '==', uid), limit(200)));
      if (!snap.empty) {
        const batch = writeBatch(db);
        snap.docs.forEach((d) => batch.delete(d.ref));
        await batch.commit();
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }

  try {
    const sessionsSnap = await getDocs(
      query(collection(db, 'users', uid, 'chatSessions'), where('uid', '==', uid), limit(100))
    );
    for (const s of sessionsSnap.docs) {
      await deleteChatSession(uid, s.id);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `users/${uid}/chatSessions`);
  }

  try {
    await deleteDoc(doc(db, 'users', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `users/${uid}`);
  }
}
