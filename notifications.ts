import type { SupportedLanguage } from '../types';

export type BrowserNotificationPermission = 'granted' | 'denied' | 'default' | 'unsupported';

export function getBrowserNotificationPermission(): BrowserNotificationPermission {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export async function requestBrowserNotificationPermission(): Promise<BrowserNotificationPermission> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  const result = await Notification.requestPermission();
  return result;
}

export function triggerWebNotification(title: string, body: string): boolean {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }
  if (Notification.permission !== 'granted') {
    return false;
  }
  try {
    new Notification(title, {
      body,
      tag: `healthai-${Date.now()}`,
    });
    return true;
  } catch {
    return false;
  }
}

export function getTestNotificationCopy(language: SupportedLanguage): { title: string; body: string } {
  if (language === 'te') {
    return {
      title: 'HealthAI రిమైండర్ పరీక్ష',
      body: 'ఈ ట్యాబ్ తెరిచి ఉన్నప్పుడు మీ మందులు మరియు ఆరోగ్య అలవాట్ల అలర్ట్‌లు ఇక్కడ కనిపిస్తాయి.',
    };
  }
  return {
    title: 'HealthAI Reminder Check',
    body: 'Notifications are active while your HealthAI web tab is open.',
  };
}
