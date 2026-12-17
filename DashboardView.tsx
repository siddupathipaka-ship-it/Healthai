import React from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Droplets,
  FileText,
  Footprints,
  HeartPulse,
  MessageSquare,
  Moon,
  Pill,
  Salad,
  Stethoscope,
} from 'lucide-react';
import type {
  AppSection,
  DailyHealthLog,
  MedicineReminder,
  UserProfile,
} from '../types';
import type { HealthAiStrings } from '../data/translations';
import { getLast7DateKeys, getTodayDateKey } from '../services/firestoreService';

interface DashboardViewProps {
  profile: UserProfile;
  medicines: MedicineReminder[];
  dailyLogs: DailyHealthLog[];
  strings: HealthAiStrings;
  onNavigate: (section: AppSection) => void;
  onMarkMedicineTaken: (medicineId: string) => Promise<void>;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  medicines,
  dailyLogs,
  strings,
  onNavigate,
  onMarkMedicineTaken,
}) => {
  const todayKey = getTodayDateKey();
  const todayLog = dailyLogs.find((l) => l.dateKey === todayKey);
  const upcomingMedicines = medicines.filter((m) => m.status === 'pending').slice(0, 4);
  const habitsDoneCount = todayLog?.habitsCompleted.length ?? 0;
  const totalHabits = strings.tracker.habits.length;

  const last7Keys = getLast7DateKeys();
  const weeklyBars = last7Keys.map((dateKey) => {
    const log = dailyLogs.find((l) => l.dateKey === dateKey);
    const label = dateKey.slice(5); // MM-DD
    const waterScore = Math.min(1, (log?.waterGlasses || 0) / 8);
    const stepsScore = Math.min(1, (log?.steps || 0) / 8000);
    const sleepScore = Math.min(1, (log?.sleepHours || 0) / 8);
    const avgPct = Math.round(((waterScore + stepsScore + sleepScore) / 3) * 100);
    return { dateKey, label, avgPct, steps: log?.steps || 0, water: log?.waterGlasses || 0 };
  });

  const quickIcons: Record<
    'chat' | 'symptoms' | 'medicines' | 'tracker' | 'records' | 'diet',
    React.ComponentType<{ className?: string }>
  > = {
    chat: MessageSquare,
    symptoms: Stethoscope,
    medicines: Pill,
    tracker: Activity,
    records: FileText,
    diet: Salad,
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
      {/* Welcome Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-white p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold text-emerald-700">{strings.tagline}</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {strings.dashboard.greetingPrefix}, {profile.displayName}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{strings.dashboard.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('chat')}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-emerald-700"
        >
          <HeartPulse className="h-4 w-4" />
          <span>{strings.nav.chat}</span>
        </button>
      </div>

      {/* Today's Health Summary (4-column KPI strip) */}
      <section className="mt-6">
        <h2 className="font-display text-base font-bold text-slate-900">
          {strings.dashboard.todaySummaryTitle}
        </h2>

        <div className="mt-3 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Droplets className="h-4 w-4 text-emerald-600" />
              <span>{strings.dashboard.waterLabel}</span>
            </div>
            <div className="mt-2 font-mono-tabular text-2xl font-bold text-slate-900">
              {todayLog?.waterGlasses ?? 0}
              <span className="ml-1.5 text-xs font-normal text-slate-500">
                {strings.tracker.glassesUnit}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Moon className="h-4 w-4 text-emerald-600" />
              <span>{strings.dashboard.sleepLabel}</span>
            </div>
            <div className="mt-2 font-mono-tabular text-2xl font-bold text-slate-900">
              {todayLog?.sleepHours ?? 0}
              <span className="ml-1.5 text-xs font-normal text-slate-500">
                {strings.tracker.hoursUnit}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Activity className="h-4 w-4 text-emerald-600" />
              <span>{strings.dashboard.exerciseLabel}</span>
            </div>
            <div className="mt-2 font-mono-tabular text-2xl font-bold text-slate-900">
              {todayLog?.exerciseMinutes ?? 0}
              <span className="ml-1.5 text-xs font-normal text-slate-500">
                {strings.tracker.minutesUnit}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Footprints className="h-4 w-4 text-emerald-600" />
              <span>{strings.dashboard.stepsLabel}</span>
            </div>
            <div className="mt-2 font-mono-tabular text-2xl font-bold text-slate-900">
              {(todayLog?.steps ?? 0).toLocaleString()}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Medicines + Habits + Weekly Progress */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Upcoming Medicine Reminders */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">
              {strings.dashboard.upcomingMedicinesTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('medicines')}
              className="text-xs font-semibold text-emerald-700 hover:underline"
            >
              {strings.nav.medicines}
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            {upcomingMedicines.length === 0 ? (
              <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                {strings.dashboard.noUpcomingMedicines}
              </p>
            ) : (
              upcomingMedicines.map((med) => (
                <div
                  key={med.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-slate-900">{med.name}</div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="font-mono-tabular">{med.reminderTime}</span>
                      <span>·</span>
                      <span className="truncate">{med.schedule}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void onMarkMedicineTaken(med.id)}
                    className="min-h-[36px] shrink-0 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    {strings.dashboard.markTaken}
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Completed Habits */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">
              {strings.dashboard.habitsTitle}
            </h2>
            <span className="font-mono-tabular text-xs font-semibold text-emerald-700">
              {habitsDoneCount}/{totalHabits} {strings.dashboard.habitsProgress}
            </span>
          </div>

          <div className="mt-4 space-y-2">
            {strings.tracker.habits.map((habit) => {
              const completed = todayLog?.habitsCompleted.includes(habit.id) ?? false;
              return (
                <div
                  key={habit.id}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm ${
                    completed
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      completed ? 'text-emerald-600' : 'text-slate-300'
                    }`}
                  />
                  <span className="truncate">{habit.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Weekly Progress Chart */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">
              {strings.dashboard.weeklyProgressTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('tracker')}
              className="text-xs font-semibold text-emerald-700 hover:underline"
            >
              {strings.nav.tracker}
            </button>
          </div>

          <div className="mt-5 flex h-44 items-end justify-between gap-2 border-b border-slate-200 pb-2">
            {weeklyBars.map((bar) => (
              <div key={bar.dateKey} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="font-mono-tabular text-[11px] text-slate-500">
                  {bar.avgPct > 0 ? `${bar.avgPct}%` : '—'}
                </span>
                <div className="flex h-28 w-full max-w-[28px] items-end rounded-t-md bg-slate-100">
                  <div
                    style={{ height: `${Math.max(bar.avgPct, bar.avgPct > 0 ? 8 : 0)}%` }}
                    className="w-full rounded-t-md bg-emerald-500 transition-all"
                  />
                </div>
                <span className="font-mono-tabular text-[11px] text-slate-500">{bar.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Quick-Access Navigation */}
      <section className="mt-8">
        <h2 className="font-display text-base font-bold text-slate-900">
          {strings.dashboard.quickAccessTitle}
        </h2>

        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {strings.dashboard.quickActions.map((action) => {
            const Icon = quickIcons[action.id];
            return (
              <button
                key={action.id}
                type="button"
                onClick={() => onNavigate(action.id)}
                className="group flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-display text-sm font-bold text-slate-900">
                      {action.title}
                    </div>
                    <div className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      {action.desc}
                    </div>
                  </div>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-700" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
