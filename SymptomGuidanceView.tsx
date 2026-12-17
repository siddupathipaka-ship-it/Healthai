import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  PhoneCall,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import type { AiSymptomGuidanceResult, SupportedLanguage } from '../types';
import type { HealthAiStrings } from '../data/translations';
import { INDIA_EMERGENCY_NUMBERS, SYMPTOM_REFERENCES } from '../data/clinicalGuides';

interface SymptomGuidanceViewProps {
  language: SupportedLanguage;
  strings: HealthAiStrings;
  onDiscussInChat: (prompt: string) => void;
}

export const SymptomGuidanceView: React.FC<SymptomGuidanceViewProps> = ({
  language,
  strings,
  onDiscussInChat,
}) => {
  const [symptom, setSymptom] = useState('');
  const [duration, setDuration] = useState('');
  const [severity, setSeverity] = useState<'mild' | 'moderate' | 'severe'>('mild');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AiSymptomGuidanceResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = symptom.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'symptom',
          query: trimmed,
          language,
          profile: {
            duration: duration.trim() || 'Not specified',
            severity,
          },
        }),
      });
      const json = (await response.json()) as {
        data?: AiSymptomGuidanceResult;
        error?: string;
      };
      if (!response.ok || !json.data) {
        throw new Error(json.error || 'Unable to generate symptom guidance.');
      }
      setResult(json.data);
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
          {strings.symptoms.title}
        </h1>
        <p className="mt-1.5 max-w-2xl text-[15px] text-slate-600">
          {strings.symptoms.subtitle}
        </p>
      </div>

      {/* Always-Visible India 112 Emergency Guidance */}
      <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <div>
            <h2 className="font-display text-sm font-bold text-red-950">
              {strings.symptoms.emergencyBannerTitle}
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-red-900 sm:text-sm">
              {strings.symptoms.emergencyBannerBody}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 rounded-xl border border-red-300 bg-white px-4 py-2 text-red-700">
          <PhoneCall className="h-4 w-4" />
          <span className="font-mono-tabular text-base font-bold">
            {strings.symptoms.indiaEmergencyNumber}
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[400px_1fr] lg:items-start">
        {/* Structured Symptom Input Form */}
        <form
          onSubmit={handleAnalyze}
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <h2 className="font-display text-base font-bold text-slate-900">
            {strings.symptoms.formTitle}
          </h2>

          <label className="block">
            <span className="text-xs font-medium text-slate-700">
              {strings.symptoms.symptomLabel}
            </span>
            <textarea
              rows={3}
              required
              maxLength={800}
              value={symptom}
              onChange={(e) => setSymptom(e.target.value)}
              placeholder={strings.symptoms.symptomPlaceholder}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-slate-700">
              {strings.symptoms.durationLabel}
            </span>
            <input
              type="text"
              maxLength={100}
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder={strings.symptoms.durationPlaceholder}
              className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </label>

          <div>
            <span className="text-xs font-medium text-slate-700">
              {strings.symptoms.severityLabel}
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {(['mild', 'moderate', 'severe'] as const).map((level) => {
                const selected = severity === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSeverity(level)}
                    className={`min-h-[42px] rounded-xl border text-xs font-semibold transition-colors ${
                      selected
                        ? level === 'severe'
                          ? 'border-red-600 bg-red-600 text-white'
                          : 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {strings.symptoms.severities[level]}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={!symptom.trim() || loading}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:bg-slate-300"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Stethoscope className="h-4 w-4" />}
            <span>
              {loading ? strings.symptoms.analyzing : strings.symptoms.analyzeButton}
            </span>
          </button>

          <p className="text-xs leading-relaxed text-slate-500">
            {strings.symptoms.nonDiagnosticNotice}
          </p>
        </form>

        {/* Guidance Output or Quick Reference Cards */}
        <div className="space-y-6">
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {error}
            </div>
          )}

          {result && (
            <section className="rounded-2xl border border-emerald-200 bg-white p-5 sm:p-7 space-y-5">
              {result.needsUrgentAttention && (
                <div className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <div>
                    <div className="font-display text-sm font-bold text-red-950">
                      {strings.symptoms.emergencyBannerTitle}
                    </div>
                    <p className="mt-1 text-sm text-red-900">
                      {strings.symptoms.emergencyBannerBody}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-start">
                <div>
                  <p className="text-xs font-semibold text-emerald-700">
                    {strings.symptoms.overviewLabel}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                    {result.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                    {result.educationalOverview}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onDiscussInChat(
                      `${result.title} (${strings.symptoms.severities[severity]}, ${duration || 'recent'})`
                    )
                  }
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-emerald-700"
                >
                  <span>{strings.symptoms.askInChatButton}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {strings.symptoms.factorsLabel}
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                    {result.generalFactors.map((item, idx) => (
                      <li key={idx}>· {item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>{strings.symptoms.comfortLabel}</span>
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                    {result.comfortSteps.map((item, idx) => (
                      <li key={idx}>· {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 md:grid-cols-2">
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <h3 className="font-display text-sm font-bold text-amber-950">
                    {strings.symptoms.warningSignsLabel}
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-amber-950">
                    {result.warningSigns.map((sign, idx) => (
                      <li key={idx}>· {sign}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <h3 className="font-display text-sm font-bold text-emerald-950">
                    {strings.symptoms.careRecommendationLabel}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-950">
                    {result.recommendedCare}
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Quick Reference Cards + India Helplines */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-slate-900">
              {strings.symptoms.referenceTitle}
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {SYMPTOM_REFERENCES.map((refItem) => (
                <div
                  key={refItem.id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {refItem.title[language]}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {refItem.summary[language]}
                  </p>
                  <ul className="mt-2.5 space-y-1 text-xs text-red-800">
                    {refItem.warningSigns[language].map((w, i) => (
                      <li key={i}>· {w}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-3">
              {INDIA_EMERGENCY_NUMBERS.map((item) => (
                <div
                  key={item.number}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                >
                  <span className="text-xs font-medium text-slate-700">
                    {item.label[language]}
                  </span>
                  <span className="font-mono-tabular text-sm font-bold text-red-700">
                    {item.number}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
