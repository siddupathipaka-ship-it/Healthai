import { useCallback, useEffect, useRef, useState } from 'react';
import { deleteUser, onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { Download, Loader2, Lock, X } from 'lucide-react';
import { auth } from './firebase';
import {
  addHealthRecord,
  addMedicineReminder,
  createOrUpdateChatSession,
  createUserProfileWithConsent,
  deleteAllUserFirestoreData,
  deleteChatSession,
  deleteHealthRecord,
  deleteMedicineReminder,
  getTodayDateKey,
  getUserProfile,
  listChatSessions,
  listHealthRecords,
  listMedicineReminders,
  listRecentDailyLogs,
  loadChatMessages,
  saveChatMessageToSession,
  saveDailyHealthLog,
  updateMedicineReminder,
  updateMedicineStatus,
  updateUserProfileSettings,
} from './services/firestoreService';
import type {
  AppSection,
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
} from './types';
import { TRANSLATIONS } from './data/translations';
import { Header } from './components/Header';
import { AuthView, ConsentGate, EmailVerificationGate } from './components/AuthView';
import { DashboardView } from './components/DashboardView';
import { ChatWorkspace } from './components/ChatWorkspace';
import { SymptomGuidanceView } from './components/SymptomGuidanceView';
import { MedicineManagerView } from './components/MedicineManagerView';
import { DailyTrackerView } from './components/DailyTrackerView';
import { HealthRecordsView } from './components/HealthRecordsView';
import { DietAssistantView } from './components/DietAssistantView';
import { ProfileNotificationsView } from './components/ProfileNotificationsView';
import { PrivacyTermsView } from './components/PrivacyTermsView';
import {
  getBrowserNotificationPermission,
  triggerWebNotification,
} from './utils/notifications';

const STORAGE_LANG_KEY = 'healthai_lang';

const PERSONAL_SECTIONS: ReadonlyArray<AppSection> = [
  'dashboard',
  'medicines',
  'tracker',
  'records',
  'profile',
];

function loadSavedLanguage(): SupportedLanguage {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'te') {
      return saved;
    }
  } catch {
    // Ignore storage unavailability
  }
  return 'en';
}

function formatCurrentTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function App() {
  const [language, setLanguage] = useState<SupportedLanguage>(loadSavedLanguage);
  const [activeSection, setActiveSection] = useState<AppSection>('chat');
  const [showAuthModalView, setShowAuthModalView] = useState(false);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);

  const [medicines, setMedicines] = useState<MedicineReminder[]>([]);
  const [dailyLogs, setDailyLogs] = useState<DailyHealthLog[]>([]);
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);

  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<ChatTopic>('general');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [showExportBanner, setShowExportBanner] = useState(true);

  const notifiedRemindersRef = useRef<Set<string>>(new Set());
  const showAuthModalRef = useRef(false);

  useEffect(() => {
    showAuthModalRef.current = showAuthModalView;
  }, [showAuthModalView]);

  const strings = TRANSLATIONS[language];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore storage error
    }
    document.documentElement.lang = language;
  }, [language]);

  const loadPersonalData = useCallback(async (uid: string) => {
    const [meds, logs, recs, sessions] = await Promise.all([
      listMedicineReminders(uid),
      listRecentDailyLogs(uid),
      listHealthRecords(uid),
      listChatSessions(uid),
    ]);
    setMedicines(meds);
    setDailyLogs(logs);
    setRecords(recs);
    setChatSessions(sessions);
  }, []);

  const syncUserAndProfile = useCallback(
    async (firebaseUser: User | null) => {
      if (!firebaseUser) {
        setUser(null);
        setProfile(null);
        setMedicines([]);
        setDailyLogs([]);
        setRecords([]);
        setChatSessions([]);
        setActiveSessionId(null);
        setAuthReady(true);
        return;
      }

      setUser(firebaseUser);
      if (!firebaseUser.emailVerified) {
        setProfile(null);
        setAuthReady(true);
        return;
      }

      setProfileLoading(true);
      try {
        const existingProfile = await getUserProfile(firebaseUser.uid);
        setProfile(existingProfile);
        if (existingProfile?.consentAccepted) {
          setLanguage(existingProfile.preferredLanguage);
          await loadPersonalData(firebaseUser.uid);
          setActiveSection((prev) =>
            prev === 'chat' && showAuthModalRef.current ? 'dashboard' : prev
          );
          setShowAuthModalView(false);
        }
      } finally {
        setProfileLoading(false);
        setAuthReady(true);
      }
    },
    [loadPersonalData]
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      void syncUserAndProfile(firebaseUser);
    });
    return unsubscribe;
  }, [syncUserAndProfile]);

  // Honest in-session notification scheduler (runs only when user granted permission & enabled reminders)
  useEffect(() => {
    if (!profile?.notificationsEnabled || getBrowserNotificationPermission() !== 'granted') {
      return;
    }

    const checkDueMedicines = () => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const todayKey = getTodayDateKey();

      for (const med of medicines) {
        if (med.status !== 'pending') continue;
        const key = `${todayKey}_${med.id}_${hhmm}`;
        if (med.reminderTime === hhmm && !notifiedRemindersRef.current.has(key)) {
          notifiedRemindersRef.current.add(key);
          triggerWebNotification(
            strings.notifications.dueMedicineTitle,
            `${med.name} (${med.reminderTime}) — ${med.schedule}`
          );
        }
      }
    };

    checkDueMedicines();
    const intervalId = window.setInterval(checkDueMedicines, 30000);
    return () => window.clearInterval(intervalId);
  }, [medicines, profile?.notificationsEnabled, strings.notifications.dueMedicineTitle]);

  const handleLanguageChange = async (nextLang: SupportedLanguage) => {
    setLanguage(nextLang);
    if (user?.emailVerified && profile?.consentAccepted) {
      setProfile((prev) => (prev ? { ...prev, preferredLanguage: nextLang } : prev));
      await updateUserProfileSettings(user.uid, { preferredLanguage: nextLang });
    }
  };

  const handleAcceptConsent = async () => {
    if (!user) return;
    await createUserProfileWithConsent({
      uid: user.uid,
      displayName: user.displayName || user.email?.split('@')[0] || 'HealthAI User',
      email: user.email || '',
      preferredLanguage: language,
      dietPreference: 'veg',
    });
    const freshProfile = await getUserProfile(user.uid);
    setProfile(freshProfile);
    await loadPersonalData(user.uid);
    setShowAuthModalView(false);
    setActiveSection('dashboard');
  };

  const handleRefreshVerified = async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    await syncUserAndProfile(auth.currentUser);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setShowAuthModalView(false);
    setActiveSection('chat');
    setMessages([]);
  };

  // AI Health Chat handler with Firestore persistence for verified, consented users
  const handleSendMessage = async (text: string, topicOverride?: ChatTopic) => {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;

    const effectiveTopic = topicOverride || activeTopic;
    if (topicOverride) {
      setActiveTopic(topicOverride);
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      topic: effectiveTopic,
      timestamp: formatCurrentTime(),
    };

    const assistantId = `assistant-${Date.now() + 1}`;
    const placeholderAssistant: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      text: '',
      topic: effectiveTopic,
      timestamp: formatCurrentTime(),
    };

    const historySnapshot = messages
      .filter((m) => !m.isError && m.text.trim().length > 0)
      .slice(-10)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg, placeholderAssistant]);
    setIsStreaming(true);

    let sessionIdToUse = activeSessionId;
    const canPersistChat = Boolean(user?.emailVerified && profile?.consentAccepted);

    if (canPersistChat && user) {
      try {
        sessionIdToUse = await createOrUpdateChatSession({
          uid: user.uid,
          sessionId: sessionIdToUse || undefined,
          title: sessionIdToUse
            ? chatSessions.find((s) => s.id === sessionIdToUse)?.title || trimmed.slice(0, 60)
            : trimmed.slice(0, 60),
          topic: effectiveTopic,
          language,
          lastMessagePreview: trimmed.slice(0, 120),
        });
        setActiveSessionId(sessionIdToUse);
        await saveChatMessageToSession({
          uid: user.uid,
          sessionId: sessionIdToUse,
          role: 'user',
          text: trimmed,
          topic: effectiveTopic,
          isEmergency: false,
        });
      } catch {
        // Continue chat even if cloud history save fails
      }
    }

    let finalReplyText = '';
    let finalEmergency = false;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language,
          topic: effectiveTopic,
          history: historySnapshot,
        }),
      });

      if (!response.ok || !response.body) {
        let errText = 'Unable to connect to HealthAI.';
        try {
          const errJson = (await response.json()) as { error?: string };
          if (errJson.error) errText = errJson.error;
        } catch {
          // Keep default error
        }
        throw new Error(errText);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const rawEvent of events) {
          const line = rawEvent.trim();
          if (!line.startsWith('data:')) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;

          try {
            const payload = JSON.parse(jsonStr) as {
              type?: string;
              text?: string;
              detected?: boolean;
              error?: string;
            };

            if (payload.type === 'emergency' && payload.detected) {
              finalEmergency = true;
              setMessages((prev) =>
                prev.map((m) => (m.id === assistantId ? { ...m, isEmergency: true } : m))
              );
            } else if (payload.type === 'delta' && payload.text) {
              finalReplyText += payload.text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, text: m.text + payload.text } : m
                )
              );
            } else if (payload.type === 'error') {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? {
                        ...m,
                        text: payload.error || 'An error occurred while generating guidance.',
                        isError: true,
                      }
                    : m
                )
              );
            }
          } catch {
            // Skip malformed SSE frame
          }
        }
      }

      if (canPersistChat && user && sessionIdToUse && finalReplyText.trim()) {
        await saveChatMessageToSession({
          uid: user.uid,
          sessionId: sessionIdToUse,
          role: 'assistant',
          text: finalReplyText,
          topic: effectiveTopic,
          isEmergency: finalEmergency,
        });
        await createOrUpdateChatSession({
          uid: user.uid,
          sessionId: sessionIdToUse,
          title:
            chatSessions.find((s) => s.id === sessionIdToUse)?.title || trimmed.slice(0, 60),
          topic: effectiveTopic,
          language,
          lastMessagePreview: finalReplyText.slice(0, 120),
        });
        const freshSessions = await listChatSessions(user.uid);
        setChatSessions(freshSessions);
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Network error. Please try again.';
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, text: errorMessage, isError: true } : m
        )
      );
    } finally {
      setIsStreaming(false);
    }
  };

  const handleSelectSession = async (sessionId: string) => {
    if (!user || isStreaming) return;
    setActiveSessionId(sessionId);
    const loaded = await loadChatMessages(user.uid, sessionId);
    setMessages(loaded);
  };

  const handleDeleteSession = async (sessionId: string) => {
    if (!user) return;
    await deleteChatSession(user.uid, sessionId);
    if (activeSessionId === sessionId) {
      setActiveSessionId(null);
      setMessages([]);
    }
    const freshSessions = await listChatSessions(user.uid);
    setChatSessions(freshSessions);
  };

  const handleNewChat = () => {
    setActiveSessionId(null);
    setMessages([]);
  };

  const handleDiscussInChat = (prompt: string, topic: ChatTopic) => {
    setShowAuthModalView(false);
    setActiveSection('chat');
    setActiveSessionId(null);
    setMessages([]);
    void handleSendMessage(prompt, topic);
  };

  const handleSelectSection = (section: AppSection) => {
    setShowAuthModalView(false);
    setActiveSection(section);
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    await deleteAllUserFirestoreData(user.uid);
    await deleteUser(user);
    setShowAuthModalView(false);
    setActiveSection('chat');
    setMessages([]);
  };

  const isFullyReady = Boolean(user && user.emailVerified && profile?.consentAccepted);
  const requiresAuthForCurrentView = PERSONAL_SECTIONS.includes(activeSection);

  const renderMainContent = () => {
    if (!authReady || profileLoading) {
      return (
        <div className="flex min-h-[calc(100dvh-4rem)] items-center justify-center">
          <div className="flex items-center gap-2.5 text-sm font-medium text-slate-600">
            <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
            <span>{strings.common.loading}</span>
          </div>
        </div>
      );
    }

    if (showAuthModalView && !user) {
      return (
        <AuthView
          strings={strings}
          onOpenPrivacy={() => {
            setShowAuthModalView(false);
            setActiveSection('privacy');
          }}
        />
      );
    }

    if (user && !user.emailVerified && (requiresAuthForCurrentView || showAuthModalView)) {
      return (
        <EmailVerificationGate
          user={user}
          strings={strings}
          onRefreshVerified={handleRefreshVerified}
          onLogout={handleLogout}
        />
      );
    }

    if (user && user.emailVerified && !profile?.consentAccepted && (requiresAuthForCurrentView || showAuthModalView)) {
      return (
        <ConsentGate
          strings={strings}
          language={language}
          onAcceptConsent={handleAcceptConsent}
          onOpenPrivacy={() => {
            setShowAuthModalView(false);
            setActiveSection('privacy');
          }}
          onLogout={handleLogout}
        />
      );
    }

    if (!isFullyReady && requiresAuthForCurrentView) {
      return (
        <div className="mx-auto flex min-h-[calc(100dvh-6rem)] max-w-lg flex-col justify-center px-4 py-10">
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-display text-xl font-bold text-slate-900">
              {strings.auth.authRequiredTitle}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {strings.auth.authRequiredBody}
            </p>
            <button
              type="button"
              onClick={() => setShowAuthModalView(true)}
              className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              {strings.auth.signInNowButton}
            </button>
          </div>
        </div>
      );
    }

    switch (activeSection) {
      case 'dashboard':
        return profile ? (
          <DashboardView
            profile={profile}
            medicines={medicines}
            dailyLogs={dailyLogs}
            strings={strings}
            onNavigate={handleSelectSection}
            onMarkMedicineTaken={async (id) => {
              if (!user) return;
              await updateMedicineStatus(user.uid, id, 'taken');
              setMedicines(await listMedicineReminders(user.uid));
            }}
          />
        ) : null;

      case 'chat':
        return (
          <ChatWorkspace
            messages={messages}
            sessions={chatSessions}
            activeSessionId={activeSessionId}
            activeTopic={activeTopic}
            onSelectTopic={setActiveTopic}
            onSendMessage={handleSendMessage}
            onNewChat={handleNewChat}
            onSelectSession={handleSelectSession}
            onDeleteSession={handleDeleteSession}
            isStreaming={isStreaming}
            isAuthenticated={isFullyReady}
            language={language}
            strings={strings}
            onNavigateSection={handleSelectSection}
          />
        );

      case 'symptoms':
        return (
          <SymptomGuidanceView
            language={language}
            strings={strings}
            onDiscussInChat={(prompt) => handleDiscussInChat(prompt, 'symptoms')}
          />
        );

      case 'medicines':
        return user ? (
          <MedicineManagerView
            medicines={medicines}
            strings={strings}
            onAdd={async (input) => {
              await addMedicineReminder(user.uid, input);
              setMedicines(await listMedicineReminders(user.uid));
            }}
            onUpdate={async (id, input) => {
              await updateMedicineReminder(user.uid, id, input);
              setMedicines(await listMedicineReminders(user.uid));
            }}
            onUpdateStatus={async (id, status: MedicineStatus) => {
              await updateMedicineStatus(user.uid, id, status);
              setMedicines(await listMedicineReminders(user.uid));
            }}
            onDelete={async (id) => {
              await deleteMedicineReminder(user.uid, id);
              setMedicines(await listMedicineReminders(user.uid));
            }}
          />
        ) : null;

      case 'tracker':
        return user ? (
          <DailyTrackerView
            dailyLogs={dailyLogs}
            strings={strings}
            onSaveDailyLog={async (log) => {
              await saveDailyHealthLog(user.uid, log);
              setDailyLogs(await listRecentDailyLogs(user.uid));
            }}
          />
        ) : null;

      case 'records':
        return user ? (
          <HealthRecordsView
            records={records}
            strings={strings}
            onAddRecord={async (input: {
              title: string;
              recordType: HealthRecordType;
              recordDate: string;
              provider?: string;
              notes: string;
              attachmentName?: string;
            }) => {
              await addHealthRecord(user.uid, input);
              setRecords(await listHealthRecords(user.uid));
            }}
            onDeleteRecord={async (id) => {
              await deleteHealthRecord(user.uid, id);
              setRecords(await listHealthRecords(user.uid));
            }}
          />
        ) : null;

      case 'diet':
        return (
          <DietAssistantView
            language={language}
            defaultDiet={profile?.dietPreference || 'veg'}
            strings={strings}
            onDiscussInChat={(prompt) => handleDiscussInChat(prompt, 'diet')}
          />
        );

      case 'profile':
        return profile && user ? (
          <ProfileNotificationsView
            profile={profile}
            strings={strings}
            onUpdateProfile={async (updates: {
              displayName?: string;
              preferredLanguage?: SupportedLanguage;
              dietPreference?: DietPreference;
              notificationsEnabled?: boolean;
            }) => {
              await updateUserProfileSettings(user.uid, updates);
              if (updates.preferredLanguage) {
                setLanguage(updates.preferredLanguage);
              }
              const fresh = await getUserProfile(user.uid);
              setProfile(fresh);
            }}
            onDeleteAccount={handleDeleteAccount}
            onLogout={handleLogout}
          />
        ) : null;

      case 'privacy':
        return <PrivacyTermsView strings={strings} />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <Header
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        language={language}
        onSelectLanguage={(lang) => void handleLanguageChange(lang)}
        strings={strings}
        isAuthenticated={Boolean(user)}
        userDisplayName={profile?.displayName || user?.displayName || undefined}
        onOpenAuth={() => setShowAuthModalView(true)}
        onLogout={() => void handleLogout()}
      />

      {import.meta.env.DEV && showExportBanner && (
        <div className="border-b border-emerald-200 bg-emerald-50/90 px-4 py-2 text-xs text-emerald-950">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 sm:px-2">
            <span className="font-medium">
              {language === 'te'
                ? 'Vercel డిప్లాయ్‌మెంట్‌కు సిద్ధంగా ఉన్న పూర్తి HealthAI సోర్స్ కోడ్:'
                : 'Complete Vercel-ready HealthAI source package is ready:'}
            </span>
            <div className="flex items-center gap-2">
              <a
                href="/api/export-zip"
                download="healthai-vercel.zip"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{language === 'te' ? 'ZIP డౌన్‌లోడ్ చేయండి' : 'Download healthai-vercel.zip'}</span>
              </a>
              <button
                type="button"
                onClick={() => setShowExportBanner(false)}
                aria-label="Dismiss export banner"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-emerald-800 hover:bg-emerald-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <main>{renderMainContent()}</main>

      {activeSection !== 'chat' && (
        <footer className="mt-12 border-t border-slate-200 bg-white px-4 py-5 text-center text-xs text-slate-500">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 sm:flex-row sm:px-2">
            <span>{strings.common.disclaimerFooter}</span>
            <button
              type="button"
              onClick={() => handleSelectSection('privacy')}
              className="font-medium text-emerald-700 hover:underline"
            >
              {strings.common.privacyLink}
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
