import type { SupportedLanguage } from '../types';

export interface HealthAiStrings {
  brandName: string;
  tagline: string;
  nav: {
    dashboard: string;
    chat: string;
    symptoms: string;
    medicines: string;
    tracker: string;
    records: string;
    diet: string;
    profile: string;
    privacy: string;
  };
  auth: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    loginTab: string;
    signupTab: string;
    forgotTab: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    loginButton: string;
    signupButton: string;
    forgotButton: string;
    googleButton: string;
    orDivider: string;
    forgotLink: string;
    backToLogin: string;
    logoutButton: string;
    resetSentMessage: string;
    verifyTitle: string;
    verifyBody: string;
    resendVerifyButton: string;
    refreshVerifyButton: string;
    verifySentNotice: string;
    authRequiredTitle: string;
    authRequiredBody: string;
    signInNowButton: string;
    providerDisabledHelp: string;
    consentTitle: string;
    consentSubtitle: string;
    consentBullets: string[];
    consentCheckbox: string;
    consentSubmit: string;
  };
  dashboard: {
    greetingPrefix: string;
    subtitle: string;
    todaySummaryTitle: string;
    waterLabel: string;
    sleepLabel: string;
    exerciseLabel: string;
    stepsLabel: string;
    upcomingMedicinesTitle: string;
    noUpcomingMedicines: string;
    markTaken: string;
    habitsTitle: string;
    habitsProgress: string;
    weeklyProgressTitle: string;
    quickAccessTitle: string;
    quickActions: Array<{
      id: 'chat' | 'symptoms' | 'medicines' | 'tracker' | 'records' | 'diet';
      title: string;
      desc: string;
    }>;
  };
  chat: {
    historyTitle: string;
    newChat: string;
    noHistory: string;
    deleteChat: string;
    topicsTitle: string;
    topics: {
      general: string;
      symptoms: string;
      medicines: string;
      nutrition: string;
      diet: string;
      emergency: string;
    };
    welcomeHeadline: string;
    welcomeSubtext: string;
    starters: Array<{
      label: string;
      prompt: string;
      topic: 'general' | 'symptoms' | 'diet' | 'emergency';
    }>;
    placeholder: string;
    sendButton: string;
    thinkingLabel: string;
    copyText: string;
    copiedText: string;
    speakText: string;
    stopSpeaking: string;
    emergencyAlertTitle: string;
    emergencyAlertBody: string;
    safetyBoundaryNote: string;
    guestHistoryNote: string;
  };
  symptoms: {
    title: string;
    subtitle: string;
    formTitle: string;
    symptomLabel: string;
    symptomPlaceholder: string;
    durationLabel: string;
    durationPlaceholder: string;
    severityLabel: string;
    severities: {
      mild: string;
      moderate: string;
      severe: string;
    };
    analyzeButton: string;
    analyzing: string;
    emergencyBannerTitle: string;
    emergencyBannerBody: string;
    indiaEmergencyNumber: string;
    overviewLabel: string;
    factorsLabel: string;
    comfortLabel: string;
    warningSignsLabel: string;
    careRecommendationLabel: string;
    askInChatButton: string;
    referenceTitle: string;
    nonDiagnosticNotice: string;
  };
  medicines: {
    title: string;
    subtitle: string;
    safetyBanner: string;
    addTitle: string;
    editTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    scheduleLabel: string;
    schedulePlaceholder: string;
    timeLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    saveButton: string;
    cancelEdit: string;
    listTitle: string;
    emptyState: string;
    statusLabels: {
      pending: string;
      taken: string;
      skipped: string;
    };
    editButton: string;
    deleteButton: string;
    confirmDelete: string;
  };
  tracker: {
    title: string;
    subtitle: string;
    todayLogTitle: string;
    waterLabel: string;
    glassesUnit: string;
    sleepLabel: string;
    hoursUnit: string;
    exerciseLabel: string;
    minutesUnit: string;
    stepsLabel: string;
    stepsUnit: string;
    saveButton: string;
    savingButton: string;
    savedNotice: string;
    habitsTitle: string;
    weeklyChartsTitle: string;
    noWeeklyData: string;
    habits: Array<{ id: string; label: string }>;
  };
  records: {
    title: string;
    subtitle: string;
    privacyBanner: string;
    addTitle: string;
    titleLabel: string;
    titlePlaceholder: string;
    typeLabel: string;
    types: {
      consultation: string;
      lab_report: string;
      prescription: string;
      vaccination: string;
      allergy_note: string;
      other: string;
    };
    dateLabel: string;
    providerLabel: string;
    providerPlaceholder: string;
    attachmentLabel: string;
    attachmentPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    saveButton: string;
    listTitle: string;
    emptyState: string;
    deleteButton: string;
  };
  diet: {
    title: string;
    subtitle: string;
    macroSectionTitle: string;
    macros: Array<{ key: 'calories' | 'protein' | 'carbohydrates' | 'fibre'; title: string; desc: string }>;
    plannerTitle: string;
    dietTypeLabel: string;
    dietTypes: {
      veg: string;
      nonVeg: string;
      eggetarian: string;
      vegan: string;
    };
    goalLabel: string;
    goals: string[];
    focusLabel: string;
    focusPlaceholder: string;
    generateButton: string;
    generating: string;
    mealsTitle: string;
    habitsTitle: string;
    askChatButton: string;
    safeDietBanner: string;
  };
  notifications: {
    title: string;
    subtitle: string;
    permissionLabel: string;
    states: {
      granted: string;
      denied: string;
      default: string;
      unsupported: string;
    };
    enableToggleLabel: string;
    requestPermissionButton: string;
    honestNote: string;
    deniedHelp: string;
    dueMedicineTitle: string;
    habitReminderTitle: string;
    testReminderButton: string;
  };
  profile: {
    title: string;
    subtitle: string;
    displayNameLabel: string;
    emailLabel: string;
    languageLabel: string;
    dietPrefLabel: string;
    saveProfileButton: string;
    profileSaved: string;
    dangerTitle: string;
    dangerDesc: string;
    deleteAccountButton: string;
    deleteConfirmLabel: string;
    deleteConfirmButton: string;
    reauthNeededError: string;
  };
  privacy: {
    title: string;
    subtitle: string;
    medicalDisclaimerTitle: string;
    medicalDisclaimerBody: string;
    privacyPolicyTitle: string;
    privacyPoints: string[];
    termsTitle: string;
    termsPoints: string[];
    emergencyTitle: string;
    emergencyBody: string;
  };
  common: {
    loading: string;
    close: string;
    disclaimerFooter: string;
    privacyLink: string;
  };
}

export const TRANSLATIONS: Record<SupportedLanguage, HealthAiStrings> = {
  en: {
    brandName: 'HealthAI',
    tagline: 'Your Personal Health Companion',
    nav: {
      dashboard: 'Dashboard',
      chat: 'AI Chat',
      symptoms: 'Symptoms',
      medicines: 'Medicines',
      tracker: 'Daily Tracker',
      records: 'Health Records',
      diet: 'Diet Assistant',
      profile: 'Profile & Alerts',
      privacy: 'Privacy & Terms',
    },
    auth: {
      welcomeTitle: 'Welcome to HealthAI',
      welcomeSubtitle: 'Your Personal Health Companion — private, simple, and bilingual in English and Telugu.',
      loginTab: 'Sign In',
      signupTab: 'Create Account',
      forgotTab: 'Reset Password',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Minimum 6 characters',
      loginButton: 'Sign In',
      signupButton: 'Create HealthAI Account',
      forgotButton: 'Send Password Reset Link',
      googleButton: 'Continue with Google',
      orDivider: 'or',
      forgotLink: 'Forgot password?',
      backToLogin: 'Back to Sign In',
      logoutButton: 'Sign Out',
      resetSentMessage: 'Password reset instructions have been sent to your email.',
      verifyTitle: 'Verify Your Email Address',
      verifyBody:
        'To keep your private health records and reminders secure, please click the verification link we sent to your inbox, then tap Refresh Status.',
      resendVerifyButton: 'Resend Verification Email',
      refreshVerifyButton: 'I Have Verified — Refresh',
      verifySentNotice: 'Verification email sent. Please check your inbox and spam folder.',
      authRequiredTitle: 'Sign in to access your personal health space',
      authRequiredBody:
        'Your dashboard, medicine reminders, daily health tracker, private health records, and saved AI chat history are strictly protected under your personal account.',
      signInNowButton: 'Sign In / Create Account',
      providerDisabledHelp:
        'Email/Password sign-in is not yet enabled in Firebase Console for this project. Use Google Sign-In above, or enable Email/Password under Firebase Console -> Authentication -> Sign-in method.',
      consentTitle: 'Privacy & Health Data Consent',
      consentSubtitle:
        'Before we store any personal wellness logs, medicine schedules, or health history notes, please review and confirm your consent:',
      consentBullets: [
        'We collect only the health notes, medicine schedules, and daily tracker entries you choose to save.',
        'Your personal records are isolated to your account and never exposed publicly or sold.',
        'HealthAI is an educational companion and is NOT a substitute for a licensed doctor, diagnosis, or prescription.',
        'You can delete individual records or permanently delete your entire account and data at any time.',
      ],
      consentCheckbox: 'I understand HealthAI is educational only and consent to storing my personal health data privately.',
      consentSubmit: 'Accept & Continue to HealthAI',
    },
    dashboard: {
      greetingPrefix: 'Hello',
      subtitle: 'Here is your personal health summary and quick tools for today.',
      todaySummaryTitle: 'Today’s Health Summary',
      waterLabel: 'Water Intake',
      sleepLabel: 'Sleep',
      exerciseLabel: 'Exercise',
      stepsLabel: 'Steps',
      upcomingMedicinesTitle: 'Upcoming Medicine Reminders',
      noUpcomingMedicines: 'No pending medicine reminders right now.',
      markTaken: 'Mark Taken',
      habitsTitle: 'Daily Habits',
      habitsProgress: 'completed today',
      weeklyProgressTitle: '7-Day Wellness Overview',
      quickAccessTitle: 'Quick Health Tools',
      quickActions: [
        { id: 'chat', title: 'AI Health Chat', desc: 'Ask health, nutrition & wellness questions' },
        { id: 'symptoms', title: 'Symptom Guidance', desc: 'Check symptom info & 112 emergency help' },
        { id: 'medicines', title: 'Medicine Manager', desc: 'Track doctor-prescribed schedules' },
        { id: 'tracker', title: 'Daily Tracker', desc: 'Log water, sleep, exercise & steps' },
        { id: 'records', title: 'Health Records', desc: 'Organize private medical history' },
        { id: 'diet', title: 'AI Diet Assistant', desc: 'Balanced veg & non-veg nutrition guide' },
      ],
    },
    chat: {
      historyTitle: 'Chat History',
      newChat: 'New Chat',
      noHistory: 'Your saved AI conversations will appear here.',
      deleteChat: 'Delete chat',
      topicsTitle: 'Topic',
      topics: {
        general: 'General Wellness',
        symptoms: 'Symptom Info',
        medicines: 'Medicine Safety',
        nutrition: 'Fitness & Habits',
        diet: 'Diet Guidance',
        emergency: 'Emergency 112',
      },
      welcomeHeadline: 'Ask HealthAI anything about health & wellness',
      welcomeSubtext:
        'Simple, trustworthy health education in English or Telugu. HealthAI never diagnoses conditions or prescribes medicines.',
      starters: [
        {
          label: 'Daily Hydration & Energy',
          prompt: 'How much water should an adult generally drink each day, and what are simple signs of dehydration?',
          topic: 'general',
        },
        {
          label: 'Fever Comfort Steps',
          prompt: 'What are safe comfort steps for mild fever at home, and what warning signs mean I should see a doctor?',
          topic: 'symptoms',
        },
        {
          label: 'Balanced Vegetarian Plate',
          prompt: 'Explain calories, protein, carbs, and fibre simply with a balanced Indian vegetarian meal example.',
          topic: 'diet',
        },
        {
          label: 'Beginner Walking Plan',
          prompt: 'Suggest a safe 20-minute daily walking and stretching routine suitable for beginners and older adults.',
          topic: 'general',
        },
      ],
      placeholder: 'Ask a general health, nutrition, fitness, or wellness question...',
      sendButton: 'Send',
      thinkingLabel: 'Preparing simple explanation...',
      copyText: 'Copy',
      copiedText: 'Copied',
      speakText: 'Listen',
      stopSpeaking: 'Stop',
      emergencyAlertTitle: 'Emergency Warning — Call 112 (India)',
      emergencyAlertBody:
        'These symptoms may need urgent medical care. In India, call 112 (or 108 ambulance) immediately, or visit the nearest hospital emergency department.',
      safetyBoundaryNote:
        'Educational guidance only. HealthAI never diagnoses diseases, prescribes medicines, or advises changing prescribed doses.',
      guestHistoryNote: 'Sign in to save chat history securely to your private account.',
    },
    symptoms: {
      title: 'Symptom Guidance',
      subtitle:
        'Enter your symptom, duration, and severity to get simple educational information and warning signs — never a diagnosis.',
      formTitle: 'Describe Your Symptom',
      symptomLabel: 'Symptom or Discomfort',
      symptomPlaceholder: 'e.g., Persistent dry cough, mild dizziness, headache...',
      durationLabel: 'Duration',
      durationPlaceholder: 'e.g., 2 days, since morning, 1 week...',
      severityLabel: 'Severity',
      severities: {
        mild: 'Mild',
        moderate: 'Moderate',
        severe: 'Severe',
      },
      analyzeButton: 'Get Educational Guidance',
      analyzing: 'Checking guidance...',
      emergencyBannerTitle: 'Emergency Guidance (India: Dial 112)',
      emergencyBannerBody:
        'For severe chest pain, trouble breathing, stroke signs (face droop, arm weakness, slurred speech), heavy bleeding, or unconsciousness, call 112 or 108 immediately.',
      indiaEmergencyNumber: '112 / 108',
      overviewLabel: 'General Educational Overview',
      factorsLabel: 'Possible General Factors (Not a Diagnosis)',
      comfortLabel: 'General Comfort & Safe Care',
      warningSignsLabel: 'Warning Signs to Watch For',
      careRecommendationLabel: 'Recommended Medical Attention',
      askInChatButton: 'Discuss Further in AI Chat',
      referenceTitle: 'Common Symptom Reference',
      nonDiagnosticNotice:
        'HealthAI does not diagnose medical conditions. Always consult a qualified physician for medical evaluation.',
    },
    medicines: {
      title: 'Medicine Manager',
      subtitle:
        'Track your doctor-prescribed medicines, schedules, and reminder statuses in one private place.',
      safetyBanner:
        'HealthAI never recommends medicines or dosages. Enter only schedules prescribed by your doctor.',
      addTitle: 'Add Doctor-Prescribed Reminder',
      editTitle: 'Edit Medicine Reminder',
      nameLabel: 'Medicine Name',
      namePlaceholder: 'e.g., Prescribed Tablet Name',
      scheduleLabel: 'Doctor-Prescribed Schedule',
      schedulePlaceholder: 'e.g., Once daily after breakfast (as prescribed)',
      timeLabel: 'Reminder Time',
      notesLabel: 'Notes (Optional)',
      notesPlaceholder: 'e.g., Take with water',
      saveButton: 'Save Reminder',
      cancelEdit: 'Cancel',
      listTitle: 'Your Medicine Schedule',
      emptyState: 'No medicine reminders added yet. Add a doctor-prescribed schedule on the left.',
      statusLabels: {
        pending: 'Pending',
        taken: 'Taken',
        skipped: 'Skipped',
      },
      editButton: 'Edit',
      deleteButton: 'Delete',
      confirmDelete: 'Remove this medicine reminder?',
    },
    tracker: {
      title: 'Daily Health Tracker',
      subtitle: 'Log today’s water, sleep, exercise, steps, and daily habits to track your 7-day progress.',
      todayLogTitle: 'Today’s Wellness Log',
      waterLabel: 'Water Intake',
      glassesUnit: 'glasses',
      sleepLabel: 'Sleep Duration',
      hoursUnit: 'hours',
      exerciseLabel: 'Exercise',
      minutesUnit: 'min',
      stepsLabel: 'Steps Walked',
      stepsUnit: 'steps',
      saveButton: 'Save Today’s Log',
      savingButton: 'Saving...',
      savedNotice: 'Today’s health log has been saved.',
      habitsTitle: 'Daily Habit Checklist',
      weeklyChartsTitle: 'Weekly Progress Charts (Last 7 Days)',
      noWeeklyData: 'Start logging today to build your 7-day progress charts.',
      habits: [
        { id: 'water_goal', label: 'Drank 8+ glasses of water' },
        { id: 'walk_move', label: 'Walked or exercised 20+ minutes' },
        { id: 'balanced_meal', label: 'Ate vegetables & balanced meals' },
        { id: 'sleep_routine', label: 'Slept 7–8 hours restfully' },
        { id: 'screen_break', label: 'Took mindful rest & screen breaks' },
      ],
    },
    records: {
      title: 'Private Health Records',
      subtitle: 'Organize your medical history, consultation notes, lab reports, and vaccinations securely.',
      privacyBanner:
        'Protected access: Only your signed-in, verified account can view, add, or delete these records.',
      addTitle: 'Add Medical History Entry',
      titleLabel: 'Record Title',
      titlePlaceholder: 'e.g., Annual Blood Checkup, Dental Visit',
      typeLabel: 'Record Category',
      types: {
        consultation: 'Doctor Consultation',
        lab_report: 'Lab Report',
        prescription: 'Prescription Note',
        vaccination: 'Vaccination',
        allergy_note: 'Allergy / Reaction Note',
        other: 'Other Health Note',
      },
      dateLabel: 'Date',
      providerLabel: 'Doctor / Clinic Name (Optional)',
      providerPlaceholder: 'e.g., Community Health Clinic',
      attachmentLabel: 'Document Reference Name (Optional)',
      attachmentPlaceholder: 'e.g., CBC_Report_Dec2026.pdf',
      notesLabel: 'Summary & Key Details',
      notesPlaceholder: 'Record test highlights, doctor advice, or allergy notes...',
      saveButton: 'Save Private Record',
      listTitle: 'Saved Health Records',
      emptyState: 'You have no saved health records yet.',
      deleteButton: 'Delete',
    },
    diet: {
      title: 'AI Diet Assistant',
      subtitle:
        'Understand calories, protein, carbohydrates, and fibre clearly, and get balanced vegetarian or non-vegetarian meal guidance.',
      macroSectionTitle: 'Understanding Everyday Nutrition',
      macros: [
        {
          key: 'calories',
          title: 'Calories (Energy)',
          desc: 'Units of energy from food that power breathing, thinking, walking, and daily activity.',
        },
        {
          key: 'protein',
          title: 'Protein (Repair & Strength)',
          desc: 'Builds and repairs muscles, immunity, and tissues. Sources: dal, paneer, curd, eggs, fish, lean poultry, nuts.',
        },
        {
          key: 'carbohydrates',
          title: 'Carbohydrates (Fuel)',
          desc: 'Primary fuel for brain and body. Prefer whole grains like millets, brown/hand-pounded rice, oats, and whole wheat.',
        },
        {
          key: 'fibre',
          title: 'Fibre (Digestion & Balance)',
          desc: 'Supports gut health and steady blood sugar. Found in leafy greens, vegetables, fruits, beans, and seeds.',
        },
      ],
      plannerTitle: 'Balanced Meal Guide Generator',
      dietTypeLabel: 'Dietary Preference',
      dietTypes: {
        veg: 'Vegetarian',
        nonVeg: 'Non-Vegetarian',
        eggetarian: 'Eggetarian',
        vegan: 'Plant-Based / Vegan',
      },
      goalLabel: 'Wellness Focus',
      goals: [
        'Balanced Everyday Energy',
        'Heart-Healthy & Low Oil Cooking',
        'Steady Blood Sugar Support',
        'Protein-Rich Strength Support',
      ],
      focusLabel: 'Meal Preference or Question (Optional)',
      focusPlaceholder: 'e.g., South Indian breakfast options, iron-rich foods, simple tiffin...',
      generateButton: 'Get Balanced Diet Suggestions',
      generating: 'Preparing nutrition guide...',
      mealsTitle: 'Suggested Balanced Meals',
      habitsTitle: 'Sustainable Eating Habits',
      askChatButton: 'Ask Follow-Up in AI Chat',
      safeDietBanner:
        'HealthAI promotes balanced, sustainable nourishment and never suggests unsafe crash or starvation diets.',
    },
    notifications: {
      title: 'Medicine & Habit Reminders',
      subtitle: 'Manage browser notification permissions honestly and transparently.',
      permissionLabel: 'Browser Permission Status',
      states: {
        granted: 'Granted (Active while HealthAI is open)',
        denied: 'Blocked in Browser Settings',
        default: 'Not Yet Requested',
        unsupported: 'Not Supported on This Browser',
      },
      enableToggleLabel: 'Enable In-App & Browser Reminders',
      requestPermissionButton: 'Allow Browser Notifications',
      honestNote:
        'Reminders only trigger when browser permission is granted and this HealthAI web tab is open. They do not run silently when your browser is completely closed.',
      deniedHelp:
        'Notifications are currently blocked by your browser. Please allow notifications for this site in your browser address bar settings to activate alerts.',
      dueMedicineTitle: 'HealthAI Medicine Reminder',
      habitReminderTitle: 'HealthAI Healthy Habit Reminder',
      testReminderButton: 'Send Test Notification',
    },
    profile: {
      title: 'Profile, Notifications & Account Safety',
      subtitle: 'Manage your language, dietary preference, reminder permissions, and data controls.',
      displayNameLabel: 'Display Name',
      emailLabel: 'Account Email',
      languageLabel: 'Preferred Language',
      dietPrefLabel: 'Default Diet Preference',
      saveProfileButton: 'Save Preferences',
      profileSaved: 'Preferences updated.',
      dangerTitle: 'Account & Data Deletion',
      dangerDesc:
        'Permanently delete your HealthAI profile, medicine schedules, daily logs, health records, and chat history from Cloud Firestore.',
      deleteAccountButton: 'Delete My Account & All Data',
      deleteConfirmLabel: 'Type DELETE to confirm permanent account removal:',
      deleteConfirmButton: 'Permanently Delete Everything',
      reauthNeededError:
        'For security, Firebase requires a recent sign-in before deleting your account. Please sign out, sign back in, and try again.',
    },
    privacy: {
      title: 'Privacy Policy, Terms & Medical Safety',
      subtitle: 'How HealthAI protects your privacy and sets clear medical boundaries.',
      medicalDisclaimerTitle: 'Important Medical Disclaimer',
      medicalDisclaimerBody:
        'HealthAI provides general health education, wellness tracking, and organizational tools. It is NOT a medical device and is NOT a substitute for a licensed physician, clinical diagnosis, prescription, or emergency care. Never disregard professional medical advice or delay seeking care because of content read on HealthAI.',
      privacyPolicyTitle: 'Privacy Policy Highlights',
      privacyPoints: [
        'Minimal Data Collection: We collect only the profile details, wellness logs, medicine schedules, and health notes you explicitly save.',
        'Strict Access Control: Cloud Firestore security rules restrict every document strictly to your authenticated, verified user ID.',
        'Zero Password Storage in Database: Authentication is handled securely by Firebase Authentication; passwords are never stored in Firestore.',
        'API Security: AI requests are routed securely through our backend server so API keys are never exposed in browser code.',
        'Full User Control: You can edit or delete records at any time or permanently delete your entire account and all stored data.',
      ],
      termsTitle: 'Terms of Use',
      termsPoints: [
        'You are responsible for entering accurate doctor-prescribed medicine schedules and confirming any health changes with your clinician.',
        'Do not rely on HealthAI for urgent medical emergencies — in India, dial 112 or 108 immediately.',
        'HealthAI reserves the right to update safety policies to protect user wellbeing.',
      ],
      emergencyTitle: 'Emergency Escalation (India: 112)',
      emergencyBody:
        'If you or someone near you experiences chest pain, difficulty breathing, stroke warning signs, severe bleeding, seizures, or loss of consciousness, call 112 (India unified emergency) or 108 (ambulance) right away.',
    },
    common: {
      loading: 'Loading...',
      close: 'Close',
      disclaimerFooter: 'HealthAI · Educational companion only — not a substitute for a doctor.',
      privacyLink: 'Privacy Policy & Terms',
    },
  },
  te: {
    brandName: 'HealthAI',
    tagline: 'మీ వ్యక్తిగత ఆరోగ్య సహాయకుడు',
    nav: {
      dashboard: 'డ్యాష్‌బోర్డ్',
      chat: 'AI చాట్',
      symptoms: 'లక్షణాలు',
      medicines: 'మందులు',
      tracker: 'రోజువారీ ట్రాకర్',
      records: 'ఆరోగ్య రికార్డులు',
      diet: 'ఆహార సహాయకుడు',
      profile: 'ప్రొఫైల్ & అలర్ట్స్',
      privacy: 'గోప్యత & నిబంధనలు',
    },
    auth: {
      welcomeTitle: 'HealthAI కి స్వాగతం',
      welcomeSubtitle: 'మీ వ్యక్తిగత ఆరోగ్య సహాయకుడు — తెలుగు మరియు ఇంగ్లీష్‌లో సరళంగా, సురక్షితంగా.',
      loginTab: 'లాగిన్',
      signupTab: 'ఖాతా సృష్టించండి',
      forgotTab: 'పాస్‌వర్డ్ రీసెట్',
      nameLabel: 'పూర్తి పేరు',
      namePlaceholder: 'మీ పేరు నమోదు చేయండి',
      emailLabel: 'ఇమెయిల్ చిరునామా',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'పాస్‌వర్డ్',
      passwordPlaceholder: 'కనీసం 6 అక్షరాలు',
      loginButton: 'లాగిన్ చేయండి',
      signupButton: 'HealthAI ఖాతా తెరవండి',
      forgotButton: 'రీసెట్ లింక్ పంపండి',
      googleButton: 'Google తో కొనసాగండి',
      orDivider: 'లేదా',
      forgotLink: 'పాస్‌వర్డ్ మర్చిపోయారా?',
      backToLogin: 'లాగిన్‌కు తిరిగి వెళ్ళండి',
      logoutButton: 'లాగౌట్',
      resetSentMessage: 'పాస్‌వర్డ్ రీసెట్ లింక్ మీ ఇమెయిల్‌కు పంపబడింది.',
      verifyTitle: 'మీ ఇమెయిల్‌ను నిర్ధారించండి',
      verifyBody:
        'మీ వ్యక్తిగత ఆరోగ్య రికార్డులు మరియు రిమైండర్‌లను సురక్షితంగా ఉంచడానికి, మీ ఇన్‌బాక్స్‌కు పంపిన లింక్‌పై క్లిక్ చేసి ఆపై రిఫ్రెష్ నొక్కండి.',
      resendVerifyButton: 'ధృవీకరణ ఇమెయిల్ మళ్ళీ పంపండి',
      refreshVerifyButton: 'నేను ధృవీకరించాను — రిఫ్రెష్',
      verifySentNotice: 'ధృవీకరణ ఇమెయిల్ పంపబడింది. దయచేసి ఇన్‌బాక్స్ మరియు స్పామ్ ఫోల్డర్ తనిఖీ చేయండి.',
      authRequiredTitle: 'మీ వ్యక్తిగత ఆరోగ్య ఖాతాలోకి లాగిన్ అవ్వండి',
      authRequiredBody:
        'మీ డ్యాష్‌బోర్డ్, మందుల రిమైండర్‌లు, రోజువారీ ఆరోగ్య ట్రాకర్, ఆరోగ్య రికార్డులు మరియు చాట్ చరిత్ర మీ ఖాతాలో పూర్తిగా సురక్షితంగా ఉంటాయి.',
      signInNowButton: 'లాగిన్ / ఖాతా సృష్టించండి',
      providerDisabledHelp:
        'ఈ ప్రాజెక్ట్‌లో Email/Password సైన్-ఇన్ ఇంకా ఎనేబుల్ చేయబడలేదు. దయచేసి పైనున్న Google సైన్-ఇన్ వాడండి లేదా Firebase Console -> Authentication -> Sign-in method లో Email/Password ఎనేబుల్ చేయండి.',
      consentTitle: 'గోప్యత & ఆరోగ్య సమాచార అనుమతి',
      consentSubtitle:
        'మీ రోజువారీ ఆరోగ్య వివరాలు, మందుల సమయాలు లేదా వైద్య రికార్డులను సేవ్ చేయడానికి ముందు దయచేసి మీ అంగీకారం తెలపండి:',
      consentBullets: [
        'మీరు స్వయంగా నమోదు చేసే ఆరోగ్య వివరాలు మరియు రిమైండర్‌లు మాత్రమే సేకరించబడతాయి.',
        'మీ వ్యక్తిగత సమాచారం మీ ఖాతాకు మాత్రమే పరిమితం; ఎవరితోనూ బహిరంగంగా పంచుకోబడదు.',
        'HealthAI ఆరోగ్య అవగాహన కోసం మాత్రమే — ఇది వైద్యుని పరీక్ష లేదా చికిత్సకు ప్రత్యామ్నాయం కాదు.',
        'మీరు ఎప్పుడైనా మీ రికార్డులను లేదా మొత్తం ఖాతాను శాశ్వతంగా తొలగించవచ్చు.',
      ],
      consentCheckbox: 'HealthAI విద్యాపరమైనది మాత్రమేనని నేను అర్థం చేసుకున్నాను మరియు నా ఆరోగ్య డేటాను సురక్షితంగా నిల్వ చేయడానికి అంగీకరిస్తున్నాను.',
      consentSubmit: 'అంగీకరించి కొనసాగండి',
    },
    dashboard: {
      greetingPrefix: 'నమస్కారం',
      subtitle: 'ఈరోజు మీ వ్యక్తిగత ఆరోగ్య సారాంశం మరియు త్వరిత సహాయకాలు ఇక్కడ ఉన్నాయి.',
      todaySummaryTitle: 'నేటి ఆరోగ్య సారాంశం',
      waterLabel: 'నీటి వినియోగం',
      sleepLabel: 'నిద్ర',
      exerciseLabel: 'వ్యాయామం',
      stepsLabel: 'అడుగులు',
      upcomingMedicinesTitle: 'రాబోయే మందుల రిమైండర్‌లు',
      noUpcomingMedicines: 'ప్రస్తుతం పెండింగ్ మందుల రిమైండర్‌లు లేవు.',
      markTaken: 'వేసుకున్నాను',
      habitsTitle: 'రోజువారీ అలవాట్లు',
      habitsProgress: 'ఈరోజు పూర్తయ్యాయి',
      weeklyProgressTitle: 'వారపు ఆరోగ్య పురోగతి (7 రోజులు)',
      quickAccessTitle: 'త్వరిత ఆరోగ్య సేవలు',
      quickActions: [
        { id: 'chat', title: 'AI ఆరోగ్య చాట్', desc: 'ఆరోగ్యం, ఆహారం & ఫిట్‌నెస్ ప్రశ్నలు అడగండి' },
        { id: 'symptoms', title: 'లక్షణాల మార్గదర్శకం', desc: 'లక్షణాల అవగాహన & 112 అత్యవసర సహాయం' },
        { id: 'medicines', title: 'మందుల మేనేజర్', desc: 'డాక్టర్ సూచించిన మందుల సమయాలు చూడండి' },
        { id: 'tracker', title: 'రోజువారీ ట్రాకర్', desc: 'నీరు, నిద్ర, వ్యాయామం & అడుగులు నమోదు చేయండి' },
        { id: 'records', title: 'ఆరోగ్య రికార్డులు', desc: 'మీ వైద్య చరిత్రను సురక్షితంగా భద్రపరచండి' },
        { id: 'diet', title: 'AI ఆహార సహాయకుడు', desc: 'శాకాహార & మాంసాహార సమతుల్య పోషణ గైడ్' },
      ],
    },
    chat: {
      historyTitle: 'చాట్ చరిత్ర',
      newChat: 'కొత్త చాట్',
      noHistory: 'మీ సేవ్ చేసిన AI సంభాషణలు ఇక్కడ కనిపిస్తాయి.',
      deleteChat: 'చాట్ తొలగించు',
      topicsTitle: 'అంశం',
      topics: {
        general: 'సాధారణ ఆరోగ్యం',
        symptoms: 'లక్షణాల సమాచారం',
        medicines: 'మందుల భద్రత',
        nutrition: 'ఫిట్‌నెస్ & అలవాట్లు',
        diet: 'ఆహార మార్గదర్శకం',
        emergency: 'అత్యవసర 112',
      },
      welcomeHeadline: 'ఆరోగ్యం & వెల్‌నెస్ గురించి HealthAI ని అడగండి',
      welcomeSubtext:
        'తెలుగు లేదా ఇంగ్లీష్‌లో సరళమైన ఆరోగ్య అవగాహన. HealthAI వ్యాధులను నిర్ధారించదు మరియు మందులు సూచించదు.',
      starters: [
        {
          label: 'రోజువారీ నీరు & శక్తి',
          prompt: 'పెద్దవారు రోజుకు సాధారణంగా ఎంత నీరు తాగాలి మరియు డీహైడ్రేషన్ లక్షణాలు ఏమిటి?',
          topic: 'general',
        },
        {
          label: 'జ్వరం ఇంటి జాగ్రత్తలు',
          prompt: 'తేలికపాటి జ్వరం ఉన్నప్పుడు ఇంట్లో తీసుకోవాల్సిన సురక్షిత జాగ్రత్తలు ఏమిటి? డాక్టర్‌ను ఎప్పుడు కలవాలి?',
          topic: 'symptoms',
        },
        {
          label: 'సమతుల్య శాకాహార భోజనం',
          prompt: 'కేలరీలు, ప్రోటీన్, కార్బోహైడ్రేట్లు మరియు ఫైబర్ గురించి సరళంగా వివరించి ఒక సమతుల్య భారతీయ శాకాహార భోజనం చెప్పండి.',
          topic: 'diet',
        },
        {
          label: 'ప్రారంభకుల నడక ప్రణాళిక',
          prompt: 'ప్రారంభకులు మరియు పెద్దవారికి సురక్షితమైన 20 నిమిషాల రోజువారీ నడక మరియు స్ట్రెచింగ్ సూచించండి.',
          topic: 'general',
        },
      ],
      placeholder: 'ఆరోగ్యం, పోషణ, ఫిట్‌నెస్ లేదా వెల్‌నెస్ గురించి ప్రశ్న అడగండి...',
      sendButton: 'పంపండి',
      thinkingLabel: 'సరళమైన వివరణ సిద్ధం చేస్తోంది...',
      copyText: 'కాపీ',
      copiedText: 'కాపీ అయింది',
      speakText: 'వినండి',
      stopSpeaking: 'ఆపండి',
      emergencyAlertTitle: 'అత్యవసర హెచ్చరిక — 112 కు కాల్ చేయండి',
      emergencyAlertBody:
        'ఈ లక్షణాలకు తక్షణ వైద్య సహాయం అవసరం కావచ్చు. భారతదేశంలో వెంటనే 112 (లేదా 108 అంబులెన్స్) కు కాల్ చేయండి లేదా సమీప ఆసుపత్రికి వెళ్లండి.',
      safetyBoundaryNote:
        'ఇది అవగాహన కోసం మాత్రమే. HealthAI వ్యాధులను నిర్ధారించదు, మందులు ఇవ్వదు లేదా మోతాదులను మార్చమని చెప్పదు.',
      guestHistoryNote: 'చాట్ చరిత్రను మీ ఖాతాలో సురక్షితంగా సేవ్ చేయడానికి లాగిన్ అవ్వండి.',
    },
    symptoms: {
      title: 'లక్షణాల మార్గదర్శకం',
      subtitle:
        'మీ లక్షణం, కాలవ్యవధి మరియు తీవ్రతను నమోదు చేసి సాధారణ అవగాహన మరియు హెచ్చరిక సంకేతాలను తెలుసుకోండి — ఇది వైద్య నిర్ధారణ కాదు.',
      formTitle: 'మీ లక్షణాన్ని వివరించండి',
      symptomLabel: 'లక్షణం లేదా అసౌకర్యం',
      symptomPlaceholder: 'ఉదా: పొడి దగ్గు, తలతిరగడం, తలనొప్పి...',
      durationLabel: 'ఎంత కాలంగా ఉంది',
      durationPlaceholder: 'ఉదా: 2 రోజులు, ఉదయం నుండి, 1 వారం...',
      severityLabel: 'తీవ్రత స్థాయి',
      severities: {
        mild: 'తేలికపాటి',
        moderate: 'మధ్యస్థం',
        severe: 'తీవ్రమైనది',
      },
      analyzeButton: 'సమాచారం పొందండి',
      analyzing: 'విశ్లేషిస్తోంది...',
      emergencyBannerTitle: 'అత్యవసర సహాయం (భారతదేశం: 112 కు డయల్ చేయండి)',
      emergencyBannerBody:
        'తీవ్ర ఛాతీ నొప్పి, శ్వాస ఆడకపోవడం, పక్షవాతం సంకేతాలు, అధిక రక్తస్రావం లేదా స్పృహ కోల్పోతే వెంటనే 112 లేదా 108 కు కాల్ చేయండి.',
      indiaEmergencyNumber: '112 / 108',
      overviewLabel: 'సాధారణ అవగాహన సారాంశం',
      factorsLabel: 'సాధారణ కారణాలు (నిర్ధారణ కాదు)',
      comfortLabel: 'సురక్షిత ప్రాథమిక జాగ్రత్తలు',
      warningSignsLabel: 'గమనించాల్సిన హెచ్చరిక సంకేతాలు',
      careRecommendationLabel: 'వైద్య సహాయ సూచన',
      askInChatButton: 'AI చాట్‌లో మరింత చర్చించండి',
      referenceTitle: 'సాధారణ లక్షణాల సూచన',
      nonDiagnosticNotice:
        'HealthAI వ్యాధులను నిర్ధారించదు. ఖచ్చితమైన పరీక్ష కోసం అర్హత గల డాక్టర్‌ను తప్పక సంప్రదించండి.',
    },
    medicines: {
      title: 'మందుల మేనేజర్',
      subtitle:
        'మీ డాక్టర్ సూచించిన మందులు, సమయాలు మరియు రోజువారీ స్థితిని ఒకే సురక్షిత చోట నిర్వహించండి.',
      safetyBanner:
        'HealthAI ఎప్పుడూ మందులను లేదా మోతాదులను సూచించదు. మీ డాక్టర్ రాసిచ్చిన వివరాలను మాత్రమే నమోదు చేయండి.',
      addTitle: 'డాక్టర్ సూచించిన మందు జతచేయండి',
      editTitle: 'మందు వివరాలను సవరించండి',
      nameLabel: 'మందు పేరు',
      namePlaceholder: 'ఉదా: డాక్టర్ సూచించిన టాబ్లెట్ పేరు',
      scheduleLabel: 'డాక్టర్ సూచించిన సమయ క్రమం',
      schedulePlaceholder: 'ఉదా: రోజుకు ఒకసారి అల్పాహారం తర్వాత',
      timeLabel: 'రిమైండర్ సమయం',
      notesLabel: 'గమనికలు (ఐచ్ఛికం)',
      notesPlaceholder: 'ఉదా: నీటితో వేసుకోవాలి',
      saveButton: 'సేవ్ చేయండి',
      cancelEdit: 'రద్దు చేయండి',
      listTitle: 'మీ మందుల పట్టిక',
      emptyState: 'ఇంకా మందుల రిమైండర్‌లు జోడించలేదు. ఎడమవైపు ఫారమ్ ద్వారా జోడించండి.',
      statusLabels: {
        pending: 'పెండింగ్',
        taken: 'వేసుకున్నాను',
        skipped: 'దాటవేశాను',
      },
      editButton: 'సవరించు',
      deleteButton: 'తొలగించు',
      confirmDelete: 'ఈ మందు రిమైండర్‌ను తొలగించాలా?',
    },
    tracker: {
      title: 'రోజువారీ ఆరోగ్య ట్రాకర్',
      subtitle: 'మీ 7-రోజుల పురోగతిని చూడటానికి నేటి నీరు, నిద్ర, వ్యాయామం, అడుగులు మరియు అలవాట్లను నమోదు చేయండి.',
      todayLogTitle: 'నేటి ఆరోగ్య నమోదు',
      waterLabel: 'నీరు తాగిన గ్లాసులు',
      glassesUnit: 'గ్లాసులు',
      sleepLabel: 'నిద్ర సమయం',
      hoursUnit: 'గంటలు',
      exerciseLabel: 'వ్యాయామం',
      minutesUnit: 'నిమిషాలు',
      stepsLabel: 'నడిచిన అడుగులు',
      stepsUnit: 'అడుగులు',
      saveButton: 'నేటి వివరాలు సేవ్ చేయండి',
      savingButton: 'సేవ్ అవుతోంది...',
      savedNotice: 'నేటి ఆరోగ్య వివరాలు సేవ్ చేయబడ్డాయి.',
      habitsTitle: 'రోజువారీ ఆరోగ్య అలవాట్లు',
      weeklyChartsTitle: 'వారపు పురోగతి చార్ట్‌లు (చివరి 7 రోజులు)',
      noWeeklyData: 'మీ 7-రోజుల గ్రాఫ్ చూడటానికి ఈరోజు నుండి నమోదు ప్రారంభించండి.',
      habits: [
        { id: 'water_goal', label: '8+ గ్లాసుల నీరు తాగాను' },
        { id: 'walk_move', label: '20+ నిమిషాలు నడిచాను / వ్యాయామం చేశాను' },
        { id: 'balanced_meal', label: 'కూరగాయలతో సమతుల్య భోజనం తీసుకున్నాను' },
        { id: 'sleep_routine', label: '7–8 గంటలు ప్రశాంతంగా నిద్రపోయాను' },
        { id: 'screen_break', label: 'కళ్ళకు, మనసుకు విరామం తీసుకున్నాను' },
      ],
    },
    records: {
      title: 'వ్యక్తిగత ఆరోగ్య రికార్డులు',
      subtitle: 'మీ వైద్య చరిత్ర, డాక్టర్ సంప్రదింపులు, ల్యాబ్ రిపోర్టులు మరియు టీకాల వివరాలను సురక్షితంగా దాచుకోండి.',
      privacyBanner:
        'సురక్షిత ప్రాప్యత: మీ ధృవీకరించబడిన ఖాతా మాత్రమే ఈ రికార్డులను చూడగలదు లేదా తొలగించగలదు.',
      addTitle: 'కొత్త వైద్య రికార్డు జోడించండి',
      titleLabel: 'రికార్డు శీర్షిక',
      titlePlaceholder: 'ఉదా: వార్షిక రక్త పరీక్ష, దంత పరీక్ష',
      typeLabel: 'రికార్డు రకం',
      types: {
        consultation: 'డాక్టర్ సంప్రదింపు',
        lab_report: 'ల్యాబ్ రిపోర్ట్',
        prescription: 'ప్రిస్క్రిప్షన్ నోట్',
        vaccination: 'టీకా (Vaccination)',
        allergy_note: 'అలెర్జీ గమనిక',
        other: 'ఇతర ఆరోగ్య నోట్',
      },
      dateLabel: 'తేదీ',
      providerLabel: 'డాక్టర్ / ఆసుపత్రి పేరు (ఐచ్ఛికం)',
      providerPlaceholder: 'ఉదా: కమ్యూనిటీ హెల్త్ క్లినిక్',
      attachmentLabel: 'డాక్యుమెంట్ పేరు (ఐచ్ఛికం)',
      attachmentPlaceholder: 'ఉదా: Blood_Report_Dec2026.pdf',
      notesLabel: 'సారాంశం & ముఖ్య వివరాలు',
      notesPlaceholder: 'పరీక్ష ఫలితాలు, డాక్టర్ సూచనలు లేదా అలెర్జీ వివరాలు రాయండి...',
      saveButton: 'రికార్డు సేవ్ చేయండి',
      listTitle: 'సేవ్ చేసిన ఆరోగ్య రికార్డులు',
      emptyState: 'ఇంకా ఆరోగ్య రికార్డులు ఏవీ సేవ్ చేయలేదు.',
      deleteButton: 'తొలగించు',
    },
    diet: {
      title: 'AI ఆహార సహాయకుడు',
      subtitle:
        'కేలరీలు, ప్రోటీన్, కార్బోహైడ్రేట్లు మరియు ఫైబర్ గురించి తెలుసుకొని, శాకాహార లేదా మాంసాహార సమతుల్య ఆహార సూచనలు పొందండి.',
      macroSectionTitle: 'పోషకాల సరళ అవగాహన',
      macros: [
        {
          key: 'calories',
          title: 'కేలరీలు (శక్తి)',
          desc: 'శ్వాస, ఆలోచన, నడక మరియు రోజువారీ పనులకు ఆహారం నుండి లభించే శక్తి.',
        },
        {
          key: 'protein',
          title: 'ప్రోటీన్ (బలం & మరమ్మత్తు)',
          desc: 'కండరాలు, రోగనిరోధక శక్తికి అవసరం. ఉదా: పప్పులు, పెరుగు, పనీర్, గుడ్లు, చేపలు, చికెన్, గింజలు.',
        },
        {
          key: 'carbohydrates',
          title: 'కార్బోహైడ్రేట్లు (ఇంధనం)',
          desc: 'మెదడు మరియు శరీరానికి ప్రధాన శక్తి. చిరుధాన్యాలు, గోధుమలు, ఓట్స్, దంపుడు బియ్యం మంచివి.',
        },
        {
          key: 'fibre',
          title: 'ఫైబర్ (జీర్ణక్రియ & సమతుల్యత)',
          desc: 'జీర్ణక్రియకు మరియు రక్తంలో చక్కెర నియంత్రణకు సహాయపడుతుంది. ఆకుకూరలు, కూరగాయలు, పండ్లు, పప్పులలో ఉంటుంది.',
        },
      ],
      plannerTitle: 'సమతుల్య ఆహార మార్గదర్శకం',
      dietTypeLabel: 'ఆహార రకం',
      dietTypes: {
        veg: 'శాకాహారం (Vegetarian)',
        nonVeg: 'మాంసాహారం (Non-Vegetarian)',
        eggetarian: 'గుడ్లు + శాకాహారం',
        vegan: 'పూర్తి వృక్షాహారం (Vegan)',
      },
      goalLabel: 'ఆరోగ్య లక్ష్యం',
      goals: [
        'రోజువారీ సమతుల్య శక్తి',
        'గుండెకు మేలు చేసే తక్కువ నూనె వంట',
        'రక్తంలో చక్కెర సమతుల్య సహాయం',
        'ప్రోటీన్ మరియు బలం పెంపు',
      ],
      focusLabel: 'ప్రత్యేక ఆసక్తి లేదా ప్రశ్న (ఐచ్ఛికం)',
      focusPlaceholder: 'ఉదా: దక్షిణ భారత అల్పాహారం, ఐరన్ ఆహారం, తేలికపాటి రాత్రి భోజనం...',
      generateButton: 'సమతుల్య ఆహార సూచనలు పొందండి',
      generating: 'ఆహార గైడ్ సిద్ధం చేస్తోంది...',
      mealsTitle: 'సమతుల్య భోజన సూచనలు',
      habitsTitle: 'ఆరోగ్యకరమైన ఆహార అలవాట్లు',
      askChatButton: 'AI చాట్‌లో అడగండి',
      safeDietBanner:
        'HealthAI సమతుల్య పోషణను మాత్రమే ప్రోత్సహిస్తుంది; కఠినమైన లేదా హానికర డైట్‌లను ఎప్పుడూ సూచించదు.',
    },
    notifications: {
      title: 'మందులు & అలవాట్ల రిమైండర్‌లు',
      subtitle: 'బ్రౌజర్ నోటిఫికేషన్ అనుమతులను స్పష్టంగా నిర్వహించండి.',
      permissionLabel: 'బ్రౌజర్ అనుమతి స్థితి',
      states: {
        granted: 'అనుమతి ఉంది (HealthAI తెరిచి ఉన్నప్పుడు పనిచేస్తుంది)',
        denied: 'బ్రౌజర్ సెట్టింగ్స్‌లో బ్లాక్ చేయబడింది',
        default: 'ఇంకా అనుమతి అడగలేదు',
        unsupported: 'ఈ బ్రౌజర్‌లో సపోర్ట్ లేదు',
      },
      enableToggleLabel: 'మందుల & అలవాట్ల రిమైండర్‌లను ప్రారంభించండి',
      requestPermissionButton: 'బ్రౌజర్ నోటిఫికేషన్ అనుమతి ఇవ్వండి',
      honestNote:
        'బ్రౌజర్ అనుమతి ఇచ్చి, ఈ HealthAI వెబ్ పేజీ తెరిచి ఉన్నప్పుడు మాత్రమే రిమైండర్ అలర్ట్‌లు వస్తాయి. బ్రౌజర్ పూర్తిగా మూసివేసినప్పుడు రావు.',
      deniedHelp:
        'మీ బ్రౌజర్‌లో నోటిఫికేషన్లు బ్లాక్ చేయబడ్డాయి. అలర్ట్‌ల కోసం అడ్రస్ బార్ సెట్టింగ్స్‌లో నోటిఫికేషన్లను అనుమతించండి.',
      dueMedicineTitle: 'HealthAI మందుల రిమైండర్',
      habitReminderTitle: 'HealthAI ఆరోగ్య అలవాటు రిమైండర్',
      testReminderButton: 'పరీక్ష నోటిఫికేషన్ పంపండి',
    },
    profile: {
      title: 'ప్రొఫైల్, అలర్ట్స్ & ఖాతా భద్రత',
      subtitle: 'మీ భాష, ఆహార ప్రాధాన్యత, రిమైండర్‌లు మరియు డేటా నియంత్రణలను నిర్వహించండి.',
      displayNameLabel: 'మీ పేరు',
      emailLabel: 'ఖాతా ఇమెయిల్',
      languageLabel: 'భాష',
      dietPrefLabel: 'ఆహార ప్రాధాన్యత',
      saveProfileButton: 'సెట్టింగ్స్ సేవ్ చేయండి',
      profileSaved: 'సెట్టింగ్స్ అప్‌డేట్ చేయబడ్డాయి.',
      dangerTitle: 'ఖాతా మరియు డేటా తొలగింపు',
      dangerDesc:
        'మీ HealthAI ప్రొఫైల్, మందుల సమయాలు, రోజువారీ లాగ్స్, ఆరోగ్య రికార్డులు మరియు చాట్ చరిత్రను శాశ్వతంగా తొలగించండి.',
      deleteAccountButton: 'నా ఖాతా & డేటాను తొలగించు',
      deleteConfirmLabel: 'శాశ్వత తొలగింపును నిర్ధారించడానికి DELETE అని టైప్ చేయండి:',
      deleteConfirmButton: 'అన్నీ శాశ్వతంగా తొలగించు',
      reauthNeededError:
        'భద్రత కోసం, ఖాతాను తొలగించే ముందు ఇటీవలి లాగిన్ అవసరం. దయచేసి లాగౌట్ చేసి మళ్ళీ లాగిన్ అయిన తర్వాత ప్రయత్నించండి.',
    },
    privacy: {
      title: 'గోప్యతా విధానం, నిబంధనలు & వైద్య భద్రత',
      subtitle: 'HealthAI మీ గోప్యతను ఎలా కాపాడుతుంది మరియు వైద్య పరిమితులు ఏమిటో తెలుసుకోండి.',
      medicalDisclaimerTitle: 'ముఖ్యమైన వైద్య ప్రకటన',
      medicalDisclaimerBody:
        'HealthAI సాధారణ ఆరోగ్య అవగాహన, ట్రాకింగ్ మరియు రికార్డుల నిర్వహణ కోసం మాత్రమే. ఇది వైద్య పరికరం కాదు మరియు అర్హత గల డాక్టర్, వైద్య నిర్ధారణ, ప్రిస్క్రిప్షన్ లేదా అత్యవసర చికిత్సకు ప్రత్యామ్నాయం కాదు.',
      privacyPolicyTitle: 'గోప్యతా విధానం',
      privacyPoints: [
        'అవసరమైన సమాచారం మాత్రమే: మీరు స్వయంగా సేవ్ చేసే ఆరోగ్య నోట్స్, మందుల సమయాలు మరియు లాగ్స్ మాత్రమే నిల్వ చేయబడతాయి.',
        'ఖచ్చితమైన భద్రతా నియమాలు: Cloud Firestore నియమాల ద్వారా మీ డేటా మీ ధృవీకరించబడిన ఖాతాకు మాత్రమే పరిమితం.',
        'డేటాబేస్‌లో పాస్‌వర్డ్‌లు ఉండవు: Firebase Authentication సురక్షితంగా లాగిన్‌ను నిర్వహిస్తుంది.',
        'API కీ భద్రత: అన్ని AI అభ్యర్థనలు సురక్షిత బ్యాకెండ్ సర్వర్ ద్వారా మాత్రమే జరుగుతాయి.',
        'పూర్తి నియంత్రణ: మీ రికార్డులను లేదా మొత్తం ఖాతాను ఎప్పుడైనా తొలగించవచ్చు.',
      ],
      termsTitle: 'వినియోగ నిబంధనలు',
      termsPoints: [
        'డాక్టర్ సూచించిన మందుల సమయాలను సరిగ్గా నమోదు చేయడం మరియు ఆరోగ్య మార్పులపై వైద్యుని సలహా తీసుకోవడం మీ బాధ్యత.',
        'అత్యవసర వైద్య పరిస్థితుల్లో HealthAI పై ఆధారపడకండి — భారతదేశంలో వెంటనే 112 లేదా 108 కు కాల్ చేయండి.',
        'వినియోగదారుల భద్రత కోసం HealthAI భద్రతా విధానాలను మెరుగుపరిచే హక్కు కలిగి ఉంటుంది.',
      ],
      emergencyTitle: 'అత్యవసర సహాయం (భారతదేశం: 112)',
      emergencyBody:
        'ఛాతీ నొప్పి, శ్వాస ఆడకపోవడం, పక్షవాతం సంకేతాలు, తీవ్ర రక్తస్రావం, ఫిట్స్ లేదా స్పృహ కోల్పోతే వెంటనే 112 లేదా 108 కు కాల్ చేయండి.',
    },
    common: {
      loading: 'లోడ్ అవుతోంది...',
      close: 'మూసివేయండి',
      disclaimerFooter: 'HealthAI · ఆరోగ్య అవగాహన సహాయకం — డాక్టర్ సలహాకు ప్రత్యామ్నాయం కాదు.',
      privacyLink: 'గోప్యత & నిబంధనలు',
    },
  },
};
