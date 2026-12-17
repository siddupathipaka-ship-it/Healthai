import React from 'react';
import { AlertTriangle, FileCheck2, Lock, ShieldAlert } from 'lucide-react';
import type { HealthAiStrings } from '../data/translations';

interface PrivacyTermsViewProps {
  strings: HealthAiStrings;
}

export const PrivacyTermsView: React.FC<PrivacyTermsViewProps> = ({ strings }) => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-10">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {strings.privacy.title}
        </h1>
        <p className="mt-1.5 text-[15px] text-slate-600">{strings.privacy.subtitle}</p>
      </div>

      <div className="mt-6 space-y-6">
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-amber-950">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            <span>{strings.privacy.medicalDisclaimerTitle}</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-amber-950">
            {strings.privacy.medicalDisclaimerBody}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
            <Lock className="h-5 w-5 text-emerald-600" />
            <span>{strings.privacy.privacyPolicyTitle}</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {strings.privacy.privacyPoints.map((point, idx) => (
              <li key={idx}>· {point}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
            <FileCheck2 className="h-5 w-5 text-emerald-600" />
            <span>{strings.privacy.termsTitle}</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {strings.privacy.termsPoints.map((point, idx) => (
              <li key={idx}>· {point}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-red-200 bg-red-50 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-red-950">
            <ShieldAlert className="h-5 w-5 text-red-600" />
            <span>{strings.privacy.emergencyTitle}</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-red-900">
            {strings.privacy.emergencyBody}
          </p>
        </section>
      </div>
    </div>
  );
};
