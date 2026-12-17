export type SupportedLanguage = 'en' | 'te';

export type AppSection =
  | 'dashboard'
  | 'chat'
  | 'symptoms'
  | 'medicines'
  | 'tracker'
  | 'records'
  | 'diet'
  | 'profile'
  | 'privacy';

export type ChatTopic = 'general' | 'symptoms' | 'medicines' | 'nutrition' | 'diet' | 'emergency';

export type DietPreference = 'veg' | 'nonVeg' | 'eggetarian' | 'vegan';

export type MedicineStatus = 'pending' | 'taken' | 'skipped';

export type HealthRecordType =
  | 'consultation'
  | 'lab_report'
  | 'prescription'
  | 'vaccination'
  | 'allergy_note'
  | 'other';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  preferredLanguage: SupportedLanguage;
  dietPreference: DietPreference;
  consentAccepted: boolean;
  consentAcceptedAt?: string;
  notificationsEnabled: boolean;
  ageGroup?: string;
}

export interface MedicineReminder {
  id: string;
  uid: string;
  name: string;
  schedule: string;
  reminderTime: string;
  status: MedicineStatus;
  lastActionDate: string;
  notes?: string;
}

export interface DailyHealthLog {
  id: string;
  uid: string;
  dateKey: string;
  waterGlasses: number;
  sleepHours: number;
  exerciseMinutes: number;
  steps: number;
  habitsCompleted: string[];
}

export interface HealthRecord {
  id: string;
  uid: string;
  title: string;
  recordType: HealthRecordType;
  recordDate: string;
  provider?: string;
  notes: string;
  attachmentName?: string;
}

export interface ChatSession {
  id: string;
  uid: string;
  title: string;
  topic: ChatTopic;
  language: SupportedLanguage;
  lastMessagePreview: string;
  updatedAtLabel?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  topic: ChatTopic;
  timestamp: string;
  isEmergency?: boolean;
  isError?: boolean;
}

export interface LocalizedText {
  en: string;
  te: string;
}

export interface LocalizedList {
  en: string[];
  te: string[];
}

export interface SymptomReferenceItem {
  id: string;
  category: 'common' | 'respiratory' | 'digestive' | 'urgent';
  title: LocalizedText;
  summary: LocalizedText;
  warningSigns: LocalizedList;
}

export interface AiSymptomGuidanceResult {
  title: string;
  educationalOverview: string;
  generalFactors: string[];
  comfortSteps: string[];
  warningSigns: string[];
  recommendedCare: string;
  needsUrgentAttention: boolean;
}

export interface AiDietPlanResult {
  headline: string;
  macroGuide: {
    calories: string;
    protein: string;
    carbohydrates: string;
    fibre: string;
  };
  meals: Array<{
    mealTime: string;
    suggestion: string;
    nutritionNote: string;
  }>;
  healthyHabits: string[];
  safetyNote: string;
}
