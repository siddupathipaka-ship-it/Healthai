import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, Salad, ShieldCheck } from 'lucide-react';
import type { AiDietPlanResult, DietPreference, SupportedLanguage } from '../types';
import type { HealthAiStrings } from '../data/translations';

interface DietAssistantViewProps {
  language: SupportedLanguage;
  defaultDiet: DietPreference;
  strings: HealthAiStrings;
  onDiscussInChat: (prompt: string) => void;
}

export const DietAssistantView: React.FC<DietAssistantViewProps> = ({
  language,
  defaultDiet,
  strings,
  onDiscussInChat,
}) => {
  const [dietType, setDietType] = useState<DietPreference>(defaultDiet);
  const [goalIndex, setGoalIndex] = useState(0);
  const [focus, setFocus] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<AiDietPlanResult | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'diet',
          language,
          query: focus.trim(),
          profile: {
            dietType: strings.diet.dietTypes[dietType],
            goal: strings.diet.goals[goalIndex],
          },
        }),
      });
      const json = (await response.json()) as { data?: AiDietPlanResult; error?: string };
      if (!response.ok || !json.data) {
        throw new Error(json.error || 'Unable to generate diet guide.');
      }
      setPlan(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {strings.diet.title}
        </h1>
        <p className="mt-1.5 max-w-2xl text-[15px] text-slate-600">{strings.diet.subtitle}</p>
      </div>

      {/* Safe Nutrition Banner */}
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm text-emerald-950">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
        <p>{strings.diet.safeDietBanner}</p>
      </div>

      {/* Macronutrient Education Cards */}
      <section className="mt-6">
        <h2 className="font-display text-base font-bold text-slate-900">
          {strings.diet.macroSectionTitle}
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {strings.diet.macros.map((macro) => (
            <div key={macro.key} className="rounded-2xl border border-slate-200 bg-white p-4">
              <h3 className="font-display text-sm font-bold text-emerald-800">{macro.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{macro.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Diet Guide Generator */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr] lg:items-start">
        <form
          onSubmit={handleGenerate}
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <h2 className="font-display text-base font-bold text-slate-900">
            {strings.diet.plannerTitle}
          </h2>

          <label className="block">
            <span className="text-xs font-medium text-slate-700">
              {strings.diet.dietTypeLabel}
            </span>
            <select
              value={dietType}
              onChange={(e) => setDietType(e.target.value as DietPreference)}
              className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            >
              <option value="veg">{strings.diet.dietTypes.veg}</option>
              <option value="nonVeg">{strings.diet.dietTypes.nonVeg}</option>
              <option value="eggetarian">{strings.diet.dietTypes.eggetarian}</option>
              <option value="vegan">{strings.diet.dietTypes.vegan}</option>
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-medium text-slate-700">{strings.diet.goalLabel}</span>
            <select
              value={goalIndex}
              onChange={(e) => setGoalIndex(Number(e.target.value))}
              className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            >
              {strings.diet.goals.map((g, i) => (
                <option key={i} value={i}>
                  {g}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-medium text-slate-700">{strings.diet.focusLabel}</span>
            <input
              type="text"
              maxLength={250}
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
              placeholder={strings.diet.focusPlaceholder}
              className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:bg-slate-300"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Salad className="h-4 w-4" />}
            <span>{loading ? strings.diet.generating : strings.diet.generateButton}</span>
          </button>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
              {error}
            </div>
          )}

          {plan ? (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-start">
                <h2 className="font-display text-xl font-bold text-slate-900">{plan.headline}</h2>
                <button
                  type="button"
                  onClick={() =>
                    onDiscussInChat(
                      `${plan.headline} (${strings.diet.dietTypes[dietType]})`
                    )
                  }
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                >
                  <span>{strings.diet.askChatButton}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs leading-relaxed text-slate-700">
                  <strong className="block text-slate-900">{strings.diet.macros[0].title}</strong>
                  {plan.macroGuide.calories}
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs leading-relaxed text-slate-700">
                  <strong className="block text-slate-900">{strings.diet.macros[1].title}</strong>
                  {plan.macroGuide.protein}
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs leading-relaxed text-slate-700">
                  <strong className="block text-slate-900">{strings.diet.macros[2].title}</strong>
                  {plan.macroGuide.carbohydrates}
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs leading-relaxed text-slate-700">
                  <strong className="block text-slate-900">{strings.diet.macros[3].title}</strong>
                  {plan.macroGuide.fibre}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {strings.diet.mealsTitle}
                </h3>
                <div className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200">
                  {plan.meals.map((meal, idx) => (
                    <div key={idx} className="p-4">
                      <div className="text-xs font-semibold text-emerald-700">{meal.mealTime}</div>
                      <div className="mt-1 text-sm font-medium text-slate-900">
                        {meal.suggestion}
                      </div>
                      <div className="mt-1 text-xs text-slate-600">{meal.nutritionNote}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {strings.diet.habitsTitle}
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                  {plan.healthyHabits.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                {plan.safetyNote}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {strings.diet.dietTypes[dietType]} · {strings.diet.goals[goalIndex]}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">{strings.diet.subtitle}</p>
              <button
                type="button"
                onClick={() =>
                  onDiscussInChat(
                    `${strings.diet.dietTypes[dietType]} - ${strings.diet.goals[goalIndex]}`
                  )
                }
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                <span>{strings.diet.askChatButton}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
