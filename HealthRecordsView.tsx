import React, { useState } from 'react';
import {
  FileText,
  Loader2,
  Lock,
  Plus,
  Trash2,
} from 'lucide-react';
import type { HealthRecord, HealthRecordType } from '../types';
import type { HealthAiStrings } from '../data/translations';
import { getTodayDateKey } from '../services/firestoreService';

interface HealthRecordsViewProps {
  records: HealthRecord[];
  strings: HealthAiStrings;
  onAddRecord: (input: {
    title: string;
    recordType: HealthRecordType;
    recordDate: string;
    provider?: string;
    notes: string;
    attachmentName?: string;
  }) => Promise<void>;
  onDeleteRecord: (recordId: string) => Promise<void>;
}

export const HealthRecordsView: React.FC<HealthRecordsViewProps> = ({
  records,
  strings,
  onAddRecord,
  onDeleteRecord,
}) => {
  const [title, setTitle] = useState('');
  const [recordType, setRecordType] = useState<HealthRecordType>('consultation');
  const [recordDate, setRecordDate] = useState(getTodayDateKey());
  const [provider, setProvider] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!title.trim()) {
      setError('Please enter a title for this health record.');
      return;
    }

    setSaving(true);
    try {
      await onAddRecord({
        title: title.trim(),
        recordType,
        recordDate,
        provider: provider.trim(),
        attachmentName: attachmentName.trim(),
        notes: notes.trim(),
      });
      setTitle('');
      setProvider('');
      setAttachmentName('');
      setNotes('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save health record.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {strings.records.title}
        </h1>
        <p className="mt-1.5 text-[15px] text-slate-600">{strings.records.subtitle}</p>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm text-emerald-950">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
        <p>{strings.records.privacyBanner}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[400px_1fr] lg:items-start">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <h2 className="font-display text-base font-bold text-slate-900">
            {strings.records.addTitle}
          </h2>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </div>
          )}

          <label className="block">
            <span className="text-xs font-medium text-slate-700">{strings.records.titleLabel}</span>
            <input
              type="text"
              required
              maxLength={160}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={strings.records.titlePlaceholder}
              className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-slate-700">
                {strings.records.typeLabel}
              </span>
              <select
                value={recordType}
                onChange={(e) => setRecordType(e.target.value as HealthRecordType)}
                className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              >
                <option value="consultation">{strings.records.types.consultation}</option>
                <option value="lab_report">{strings.records.types.lab_report}</option>
                <option value="prescription">{strings.records.types.prescription}</option>
                <option value="vaccination">{strings.records.types.vaccination}</option>
                <option value="allergy_note">{strings.records.types.allergy_note}</option>
                <option value="other">{strings.records.types.other}</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-700">
                {strings.records.dateLabel}
              </span>
              <input
                type="date"
                required
                value={recordDate}
                onChange={(e) => setRecordDate(e.target.value)}
                className="font-mono-tabular mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-slate-700">
              {strings.records.providerLabel}
            </span>
            <input
              type="text"
              maxLength={120}
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              placeholder={strings.records.providerPlaceholder}
              className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-slate-700">
              {strings.records.attachmentLabel}
            </span>
            <input
              type="text"
              maxLength={160}
              value={attachmentName}
              onChange={(e) => setAttachmentName(e.target.value)}
              placeholder={strings.records.attachmentPlaceholder}
              className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-slate-700">{strings.records.notesLabel}</span>
            <textarea
              rows={3}
              maxLength={2000}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={strings.records.notesPlaceholder}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={saving}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:bg-slate-300"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            <span>{strings.records.saveButton}</span>
          </button>
        </form>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="font-display text-base font-bold text-slate-900">
            {strings.records.listTitle}
          </h2>

          {records.length === 0 ? (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600">
              {strings.records.emptyState}
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {records.map((rec) => (
                <article
                  key={rec.id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-emerald-700">
                          {strings.records.types[rec.recordType]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{rec.recordDate}</span>
                        {rec.provider && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{rec.provider}</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                        {rec.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => void onDeleteRecord(rec.id)}
                      aria-label={strings.records.deleteButton}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {rec.notes && (
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                      {rec.notes}
                    </p>
                  )}

                  {rec.attachmentName && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <FileText className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{rec.attachmentName}</span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
