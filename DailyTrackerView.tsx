import React, { useEffect, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Droplets,
  Footprints,
  Loader2,
  Minus,
  Moon,
  Plus,
} from 'lucide-react';
import type { DailyHealthLog } from '../types';
import type { HealthAiStrings } from '../data/translations';
import { getLast7DateKeys, getTodayDateKey } from '../services/firestoreService';

interface DailyTrackerViewProps {
  dailyLogs: DailyHealthLog[];
  strings: HealthAiStrings;
  onSaveDailyLog: (log: Omit<DailyHealthLog, 'id' | 'uid'>) => Promise<void>;
}

export const DailyTrackerView: React.FC<DailyTrackerViewProps> = ({
  dailyLogs,
  strings,
  onSaveDailyLog,
}) => {
  const todayKey = getTodayDateKey();
  const existingToday = dailyLogs.find((l) => l.dateKey === todayKey);

  const [waterGlasses, setWaterGlasses] = useState(existingToday?.waterGlasses ?? 0);
  const [sleepHours, setSleepHours] = useState(existingToday?.sleepHours ?? 7);
  const [exerciseMinutes, setExerciseMinutes] = useState(existingToday?.exerciseMinutes ?? 0);
  const [steps, setSteps] = useState(existingToday?.steps ?? 0);
  const [habitsCompleted, setHabitsCompleted] = useState<string[]>(
    existingToday?.habitsCompleted ?? []
  );

  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (existingToday) {
      setWaterGlasses(existingToday.waterGlasses);
      setSleepHours(existingToday.sleepHours);
      setExerciseMinutes(existingToday.exerciseMinutes);
      setSteps(existingToday.steps);
      setHabitsCompleted(existingToday.habitsCompleted);
    }
  }, [existingToday]);

  const toggleHabit = (habitId: string) => {
    setSavedNotice(false);
    setHabitsCompleted((prev) =>
      prev.includes(habitId) ? prev.filter((id) => id !== habitId) : [...prev, habitId]
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSavedNotice(false);
    try {
      await onSaveDailyLog({
        dateKey: todayKey,
        waterGlasses,
        sleepHours,
        exerciseMinutes,
        steps,
        habitsCompleted,
      });
      setSavedNotice(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save today’s log.');
    } finally {
      setSaving(false);
    }
  };

  const last7Keys = getLast7DateKeys();
  const chartData = last7Keys.map((dateKey) => {
    const found = dailyLogs.find((l) => l.dateKey === dateKey);
    return {
      dateKey,
      shortDate: dateKey.slice(5),
      water: found?.waterGlasses ?? 0,
      sleep: found?.sleepHours ?? 0,
      exercise: found?.exerciseMinutes ?? 0,
      steps: found?.steps ?? 0,
    };
  });

  const maxSteps = Math.max(8000, ...chartData.map((d) => d.steps));
  const maxExercise = Math.max(45, ...chartData.map((d) => d.exercise));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {strings.tracker.title}
        </h1>
        <p className="mt-1.5 text-[15px] text-slate-600">{strings.tracker.subtitle}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[440px_1fr] lg:items-start">
        {/* Today's Input Form */}
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900">
              {strings.tracker.todayLogTitle}
            </h2>
            <span className="font-mono-tabular text-xs text-slate-500">{todayKey}</span>
          </div>

          {/* Water Intake */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <Droplets className="h-4 w-4 text-emerald-600" />
                <span>{strings.tracker.waterLabel}</span>
              </div>
              <span className="font-mono-tabular text-sm font-bold text-emerald-700">
                {waterGlasses} {strings.tracker.glassesUnit}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSavedNotice(false);
                  setWaterGlasses((w) => Math.max(0, w - 1));
                }}
                aria-label="Decrease water glasses"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              >
                <Minus className="h-4 w-4" />
              </button>
              <input
                type="range"
                min={0}
                max={20}
                value={Math.min(20, waterGlasses)}
                onChange={(e) => {
                  setSavedNotice(false);
                  setWaterGlasses(Number(e.target.value));
                }}
                className="flex-1 accent-emerald-600"
              />
              <button
                type="button"
                onClick={() => {
                  setSavedNotice(false);
                  setWaterGlasses((w) => Math.min(30, w + 1));
                }}
                aria-label="Increase water glasses"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Sleep, Exercise, Steps */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <Moon className="h-3.5 w-3.5 text-emerald-600" />
                {strings.tracker.sleepLabel} ({strings.tracker.hoursUnit})
              </span>
              <input
                type="number"
                min={0}
                max={24}
                step={0.5}
                value={sleepHours}
                onChange={(e) => {
                  setSavedNotice(false);
                  setSleepHours(Math.max(0, Math.min(24, Number(e.target.value) || 0)));
                }}
                className="font-mono-tabular mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <Activity className="h-3.5 w-3.5 text-emerald-600" />
                {strings.tracker.exerciseLabel} ({strings.tracker.minutesUnit})
              </span>
              <input
                type="number"
                min={0}
                max={600}
                value={exerciseMinutes}
                onChange={(e) => {
                  setSavedNotice(false);
                  setExerciseMinutes(Math.max(0, Math.min(600, Number(e.target.value) || 0)));
                }}
                className="font-mono-tabular mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <Footprints className="h-3.5 w-3.5 text-emerald-600" />
                {strings.tracker.stepsLabel}
              </span>
              <input
                type="number"
                min={0}
                max={100000}
                step={100}
                value={steps}
                onChange={(e) => {
                  setSavedNotice(false);
                  setSteps(Math.max(0, Math.min(100000, Number(e.target.value) || 0)));
                }}
                className="font-mono-tabular mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </label>
          </div>

          {/* Daily Habit Checklist */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900">
              {strings.tracker.habitsTitle}
            </h3>
            <div className="mt-2.5 space-y-2">
              {strings.tracker.habits.map((habit) => {
                const checked = habitsCompleted.includes(habit.id);
                return (
                  <button
                    key={habit.id}
                    type="button"
                    onClick={() => toggleHabit(habit.id)}
                    className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl border px-3.5 py-2 text-left text-sm transition-colors ${
                      checked
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-4.5 w-4.5 shrink-0 ${
                        checked ? 'text-emerald-600' : 'text-slate-300'
                      }`}
                    />
                    <span>{habit.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </div>
          )}

          {savedNotice && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-900">
              {strings.tracker.savedNotice}
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:bg-slate-300"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{saving ? strings.tracker.savingButton : strings.tracker.saveButton}</span>
          </button>
        </form>

        {/* Weekly Progress Charts */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6">
          <h2 className="font-display text-base font-bold text-slate-900">
            {strings.tracker.weeklyChartsTitle}
          </h2>

          {dailyLogs.length === 0 && (
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              {strings.tracker.noWeeklyData}
            </p>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Water Chart */}
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  {strings.tracker.waterLabel} ({strings.tracker.glassesUnit})
                </span>
              </div>
              <div className="mt-4 flex h-36 items-end justify-between gap-2">
                {chartData.map((d) => {
                  const pct = Math.min(100, Math.round((d.water / 10) * 100));
                  return (
                    <div key={d.dateKey} className="flex flex-1 flex-col items-center gap-1">
                      <span className="font-mono-tabular text-[11px] text-slate-600">
                        {d.water}
                      </span>
                      <div className="flex h-24 w-full max-w-[24px] items-end rounded-t bg-slate-100">
                        <div
                          style={{ height: `${Math.max(pct, d.water > 0 ? 8 : 0)}%` }}
                          className="w-full rounded-t bg-emerald-500"
                        />
                      </div>
                      <span className="font-mono-tabular text-[10px] text-slate-500">
                        {d.shortDate}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Steps Chart */}
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  {strings.tracker.stepsLabel}
                </span>
              </div>
              <div className="mt-4 flex h-36 items-end justify-between gap-2">
                {chartData.map((d) => {
                  const pct = Math.min(100, Math.round((d.steps / maxSteps) * 100));
                  return (
                    <div key={d.dateKey} className="flex flex-1 flex-col items-center gap-1">
                      <span className="font-mono-tabular text-[10px] text-slate-600">
                        {d.steps >= 1000 ? `${(d.steps / 1000).toFixed(1)}k` : d.steps}
                      </span>
                      <div className="flex h-24 w-full max-w-[24px] items-end rounded-t bg-slate-100">
                        <div
                          style={{ height: `${Math.max(pct, d.steps > 0 ? 8 : 0)}%` }}
                          className="w-full rounded-t bg-emerald-600"
                        />
                      </div>
                      <span className="font-mono-tabular text-[10px] text-slate-500">
                        {d.shortDate}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sleep Chart */}
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  {strings.tracker.sleepLabel} ({strings.tracker.hoursUnit})
                </span>
              </div>
              <div className="mt-4 flex h-36 items-end justify-between gap-2">
                {chartData.map((d) => {
                  const pct = Math.min(100, Math.round((d.sleep / 10) * 100));
                  return (
                    <div key={d.dateKey} className="flex flex-1 flex-col items-center gap-1">
                      <span className="font-mono-tabular text-[11px] text-slate-600">
                        {d.sleep}
                      </span>
                      <div className="flex h-24 w-full max-w-[24px] items-end rounded-t bg-slate-100">
                        <div
                          style={{ height: `${Math.max(pct, d.sleep > 0 ? 8 : 0)}%` }}
                          className="w-full rounded-t bg-teal-500"
                        />
                      </div>
                      <span className="font-mono-tabular text-[10px] text-slate-500">
                        {d.shortDate}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Exercise Chart */}
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  {strings.tracker.exerciseLabel} ({strings.tracker.minutesUnit})
                </span>
              </div>
              <div className="mt-4 flex h-36 items-end justify-between gap-2">
                {chartData.map((d) => {
                  const pct = Math.min(100, Math.round((d.exercise / maxExercise) * 100));
                  return (
                    <div key={d.dateKey} className="flex flex-1 flex-col items-center gap-1">
                      <span className="font-mono-tabular text-[11px] text-slate-600">
                        {d.exercise}
                      </span>
                      <div className="flex h-24 w-full max-w-[24px] items-end rounded-t bg-slate-100">
                        <div
                          style={{ height: `${Math.max(pct, d.exercise > 0 ? 8 : 0)}%` }}
                          className="w-full rounded-t bg-emerald-400"
                        />
                      </div>
                      <span className="font-mono-tabular text-[10px] text-slate-500">
                        {d.shortDate}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
