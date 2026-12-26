import { useEffect, useState } from 'react';
import { CheckCircle2, Copy, MessageCircle, X } from 'lucide-react';
import { ACADEMY_CONFIG, type TranslationBundle } from '../config/academyConfig';
import {
  buildWhatsAppLeadUrl,
  formatLeadSummaryText,
  validateCallbackLead,
  type LeadValidationErrors,
} from '../utils/leadForm';

interface CallbackModalProps {
  isOpen: boolean;
  initialGrade?: string;
  t: TranslationBundle;
  onClose: () => void;
}

export function CallbackModal({
  isOpen,
  initialGrade = '',
  t,
  onClose,
}: CallbackModalProps) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState(
    initialGrade || t.callbackModal.gradeOptions[0] || '',
  );
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState(
    t.callbackModal.timeOptions[0] || '',
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<LeadValidationErrors>({});
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(
    null,
  );
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [summaryCopied, setSummaryCopied] = useState(false);

  // Sync defaults when modal opens or language switches
  useEffect(() => {
    if (isOpen) {
      setGrade((prev) =>
        initialGrade
          ? initialGrade
          : t.callbackModal.gradeOptions.includes(prev)
            ? prev
            : t.callbackModal.gradeOptions[0] || '',
      );
      setPreferredTime((prev) =>
        t.callbackModal.timeOptions.includes(prev)
          ? prev
          : t.callbackModal.timeOptions[0] || '',
      );
    }
  }, [isOpen, initialGrade, t]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCallbackLead({
      name,
      grade,
      phone,
      preferredTime,
      notes,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const payload = {
      name,
      grade,
      phone,
      preferredTime,
      notes,
    };

    const whatsappUrl = buildWhatsAppLeadUrl(
      ACADEMY_CONFIG.whatsappDigits,
      payload,
      validation.normalizedPhone,
      t.academyName,
    );
    const summaryText = formatLeadSummaryText(
      payload,
      validation.normalizedPhone,
      t.academyName,
    );

    setSubmittedWhatsappUrl(whatsappUrl);
    setSubmittedSummary(summaryText);
    setSummaryCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setSummaryCopied(true);
    } catch {
      setSummaryCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedWhatsappUrl(null);
    setSubmittedSummary(null);
    setName('');
    setPhone('');
    setNotes('');
    setErrors({});
    setSummaryCopied(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E293B]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="callback-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-6 shadow-lg sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-[#EAE2D6] pb-4">
          <div>
            <h2
              id="callback-modal-title"
              className="font-editorial text-xl font-bold text-[#1E293B] sm:text-2xl"
            >
              {t.callbackModal.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
              {t.callbackModal.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.callbackModal.closeLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#EAE2D6] bg-white text-[#475569] transition-colors hover:border-[#9A3412] hover:text-[#9A3412]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {!submittedWhatsappUrl ? (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {/* Student / Parent Name */}
            <div>
              <label
                htmlFor="lead-name"
                className="block text-xs font-semibold text-[#1E293B] sm:text-sm"
              >
                {t.callbackModal.nameLabel} <span className="text-[#9A3412]">*</span>
              </label>
              <input
                id="lead-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder={t.callbackModal.namePlaceholder}
                aria-invalid={Boolean(errors.name)}
                className="mt-1.5 w-full rounded-lg border border-[#EAE2D6] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#9A3412] focus:outline-none"
              />
              {errors.name && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#9A3412]">
                  {t.callbackModal.errors.nameRequired}
                </p>
              )}
            </div>

            {/* Grade / Program */}
            <div>
              <label
                htmlFor="lead-grade"
                className="block text-xs font-semibold text-[#1E293B] sm:text-sm"
              >
                {t.callbackModal.gradeLabel} <span className="text-[#9A3412]">*</span>
              </label>
              <select
                id="lead-grade"
                value={grade}
                onChange={(e) => {
                  setGrade(e.target.value);
                  if (errors.grade) setErrors((prev) => ({ ...prev, grade: undefined }));
                }}
                aria-invalid={Boolean(errors.grade)}
                className="mt-1.5 w-full rounded-lg border border-[#EAE2D6] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#9A3412] focus:outline-none"
              >
                {t.callbackModal.gradeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.grade && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#9A3412]">
                  {t.callbackModal.errors.gradeRequired}
                </p>
              )}
            </div>

            {/* Phone / WhatsApp Number */}
            <div>
              <label
                htmlFor="lead-phone"
                className="block text-xs font-semibold text-[#1E293B] sm:text-sm"
              >
                {t.callbackModal.phoneLabel} <span className="text-[#9A3412]">*</span>
              </label>
              <input
                id="lead-phone"
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder={t.callbackModal.phonePlaceholder}
                aria-invalid={Boolean(errors.phone)}
                className="mt-1.5 w-full rounded-lg border border-[#EAE2D6] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] tabular-nums placeholder:text-[#94A3B8] focus:border-[#9A3412] focus:outline-none"
              />
              {errors.phone && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#9A3412]">
                  {t.callbackModal.errors.phoneInvalid}
                </p>
              )}
            </div>

            {/* Preferred Callback Time */}
            <div>
              <label
                htmlFor="lead-time"
                className="block text-xs font-semibold text-[#1E293B] sm:text-sm"
              >
                {t.callbackModal.timeLabel} <span className="text-[#9A3412]">*</span>
              </label>
              <select
                id="lead-time"
                value={preferredTime}
                onChange={(e) => {
                  setPreferredTime(e.target.value);
                  if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
                }}
                aria-invalid={Boolean(errors.time)}
                className="mt-1.5 w-full rounded-lg border border-[#EAE2D6] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#9A3412] focus:outline-none"
              >
                {t.callbackModal.timeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.time && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#9A3412]">
                  {t.callbackModal.errors.timeRequired}
                </p>
              )}
            </div>

            {/* Optional Notes */}
            <div>
              <label
                htmlFor="lead-notes"
                className="block text-xs font-semibold text-[#1E293B] sm:text-sm"
              >
                {t.callbackModal.notesLabel}
              </label>
              <input
                id="lead-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.callbackModal.notesPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-[#EAE2D6] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#9A3412] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#9A3412] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7C2D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.callbackModal.submitButton}</span>
            </button>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-[#15803D]/25 bg-white p-5">
              <div className="flex items-center gap-2 text-[#15803D]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-editorial text-lg font-bold text-[#1E293B]">
                  {t.callbackModal.success.heading}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {t.callbackModal.success.description}
              </p>

              {submittedSummary && (
                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-lg border border-[#EAE2D6] bg-[#FAF7F2] p-3 font-sans text-xs leading-relaxed text-[#1E293B]">
                  {submittedSummary}
                </pre>
              )}
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={submittedWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.callbackModal.success.whatsappDirectButton}</span>
              </a>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#EAE2D6] bg-white px-4 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#9A3412]"
                >
                  <Copy className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                  <span>
                    {summaryCopied
                      ? t.callbackModal.success.copiedSummaryLabel
                      : t.callbackModal.success.copySummaryButton}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#EAE2D6] bg-white px-4 py-2 text-xs font-semibold text-[#475569] transition-colors hover:border-[#1E293B] hover:text-[#1E293B]"
                >
                  {t.callbackModal.success.newEnquiryButton}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
