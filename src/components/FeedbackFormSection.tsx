import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Edit3,
  HelpCircle,
  Lightbulb,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatWhatsAppMessage,
  getFeedbackCategories,
  MAX_MESSAGE_LENGTH,
  resolveParticipantName,
  validateFeedbackInput,
  type FeedbackCategory,
  type FeedbackInput,
} from '../utils/feedback';
import { TRANSLATIONS, type Language } from '../utils/i18n';

interface FeedbackFormSectionProps {
  lang: Language;
}

const CATEGORY_ICONS: Record<FeedbackCategory, typeof HelpCircle> = {
  Question: HelpCircle,
  Suggestion: Lightbulb,
  'General Feedback': MessageSquare,
};

export function FeedbackFormSection({ lang }: FeedbackFormSectionProps) {
  const [category, setCategory] = useState<FeedbackCategory>('Question');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [hasError, setHasError] = useState(false);
  const [errorType, setErrorType] = useState<'empty' | 'tooLong' | null>(null);
  const [submittedInput, setSubmittedInput] = useState<FeedbackInput | null>(null);

  const messageTextareaRef = useRef<HTMLTextAreaElement>(null);
  const t = TRANSLATIONS[lang];
  const categories = getFeedbackCategories(lang);

  const remainingChars = MAX_MESSAGE_LENGTH - message.length;
  const isNearLimit = remainingChars <= 150;

  const activeErrorMessage =
    hasError && errorType === 'empty'
      ? t.form.emptyMessageError
      : hasError && errorType === 'tooLong'
        ? t.form.maxLengthError(MAX_MESSAGE_LENGTH)
        : null;

  const handleMessageChange = (value: string) => {
    setMessage(value);
    if (hasError && value.trim().length > 0 && value.length <= MAX_MESSAGE_LENGTH) {
      setHasError(false);
      setErrorType(null);
    }
  };

  const launchWhatsAppUrl = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const input: FeedbackInput = { category, name, message };
    const validation = validateFeedbackInput(input, lang);

    if (!validation.valid) {
      setHasError(true);
      setErrorType(message.trim().length === 0 ? 'empty' : 'tooLong');
      messageTextareaRef.current?.focus();
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(input, lang);
    setHasError(false);
    setErrorType(null);
    setSubmittedInput(input);

    launchWhatsAppUrl(whatsappUrl);
  };

  const handleEditMessage = () => {
    setSubmittedInput(null);
  };

  const handleStartOver = () => {
    setSubmittedInput(null);
    setCategory('Question');
    setName('');
    setMessage('');
    setHasError(false);
    setErrorType(null);
  };

  const submittedCategoryLabel = submittedInput
    ? t.categories[submittedInput.category].label
    : '';
  const submittedResolvedName = submittedInput
    ? resolveParticipantName(submittedInput.name, lang)
    : '';
  const submittedFormattedMessage = submittedInput
    ? formatWhatsAppMessage(submittedInput, lang)
    : '';
  const submittedWhatsappUrl = submittedInput ? buildWhatsAppUrl(submittedInput, lang) : '';

  return (
    <section
      id="feedback-form"
      aria-labelledby="feedback-section-heading"
      className="py-9 sm:py-14 lg:py-16 px-4 sm:px-8"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Editorial Guidance Column (follows form on mobile, sits left on desktop) */}
        <aside className="order-2 lg:order-1 lg:col-span-5 space-y-6 lg:pt-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A10]">
              {t.aside.eyebrow}
            </p>
            <h2
              id="feedback-section-heading"
              className="mt-2 font-sans text-2xl sm:text-[1.75rem] font-bold text-[#111111] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.aside.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
              {t.aside.description}
            </p>
          </div>

          <div className="border-t border-[#E5E0D5] pt-6 space-y-4">
            <h3 className="text-sm font-semibold text-[#111111]">{t.aside.howItWorks}</h3>
            <ol className="space-y-3 text-sm text-[#57534E]">
              <li className="flex items-start gap-3">
                <span className="font-semibold text-[#8C6A10] tabular-nums shrink-0">01.</span>
                <span>{t.aside.step1}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-semibold text-[#8C6A10] tabular-nums shrink-0">02.</span>
                <span>{t.aside.step2}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-semibold text-[#8C6A10] tabular-nums shrink-0">03.</span>
                <span>
                  {t.aside.step3Before}
                  <strong className="font-semibold text-[#111111]">{t.aside.step3Action}</strong>
                  {t.aside.step3Middle}
                  <strong className="font-semibold text-[#111111]">{t.aside.step3Send}</strong>
                  {t.aside.step3After}
                </span>
              </li>
            </ol>
          </div>

          <div className="border-t border-[#E5E0D5] pt-5 text-xs text-[#6B655D] space-y-1">
            <p className="font-medium text-[#111111]">{t.aside.officialWhatsapp}</p>
            <p className="tabular-nums">+237 670 973 535</p>
          </div>
        </aside>

        {/* Right Form / Confirmation Card (appears first on mobile for immediate QR access) */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="bg-white border border-[#E5E0D5] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(17,17,17,0.04)]">
            {submittedInput ? (
              <div
                className="space-y-6"
                role="region"
                aria-live="polite"
                aria-labelledby="whatsapp-ready-heading"
                data-testid="whatsapp-handoff-panel"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#FAF8F3] border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-[#8C6A10]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      id="whatsapp-ready-heading"
                      className="font-sans text-xl sm:text-2xl font-bold text-[#111111] tracking-tight"
                    >
                      {t.handoff.heading}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
                      {t.handoff.descriptionBefore}
                      <strong className="font-semibold text-[#111111]">{t.handoff.descriptionSend}</strong>
                      {t.handoff.descriptionAfter}
                    </p>
                  </div>
                </div>

                <div className="bg-[#FAF8F3] border border-[#E5E0D5] rounded-xl p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#57534E]">
                    <span>
                      {t.handoff.categoryMeta}{' '}
                      <strong className="text-[#111111] font-semibold">{submittedCategoryLabel}</strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.handoff.nameMeta}{' '}
                      <strong className="text-[#111111] font-semibold">{submittedResolvedName}</strong>
                    </span>
                  </div>
                  <pre className="whitespace-pre-wrap break-words font-sans text-sm text-[#292524] leading-relaxed border-t border-[#E5E0D5] pt-3">
                    {submittedFormattedMessage}
                  </pre>
                </div>

                <div className="space-y-3 pt-1">
                  <a
                    href={submittedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="open-whatsapp-link"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3.5 rounded-xl bg-[#111111] text-white font-semibold text-sm sm:text-base hover:bg-[#262624] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2"
                  >
                    <span>{t.handoff.openWhatsappButton}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={handleEditMessage}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-[#D8D1C3] bg-white text-[#111111] text-sm font-medium hover:bg-[#FAF8F3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <Edit3 className="w-4 h-4 text-[#57534E] shrink-0" aria-hidden="true" />
                      <span>{t.handoff.editButton}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleStartOver}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-[#D8D1C3] bg-white text-[#57534E] text-sm font-medium hover:bg-[#FAF8F3] hover:text-[#111111] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.handoff.newFeedbackButton}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Field 1: Feedback Category */}
                <fieldset>
                  <legend className="block text-sm font-semibold text-[#111111] mb-3">
                    {t.form.categoryLegend}
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label={t.form.categoryLegend}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  >
                    {categories.map((option) => {
                      const isSelected = category === option.id;
                      const Icon = CATEGORY_ICONS[option.id];

                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => setCategory(option.id)}
                          className={`group relative flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-3 sm:gap-2 min-h-[52px] sm:min-h-[92px] p-3.5 sm:p-4 rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-1 ${
                            isSelected
                              ? 'border-[#111111] bg-[#FAF8F3] shadow-[inset_0_0_0_1px_#111111]'
                              : 'border-[#E5E0D5] bg-white hover:border-[#C9BFA9] hover:bg-[#FAF8F3]/50'
                          }`}
                        >
                          <div className="flex items-center justify-between w-auto sm:w-full gap-2.5">
                            <Icon
                              className={`w-4 h-4 shrink-0 transition-colors ${
                                isSelected ? 'text-[#8C6A10]' : 'text-[#78716C] group-hover:text-[#111111]'
                              }`}
                              aria-hidden="true"
                            />
                            <span
                              className={`hidden sm:inline-flex items-center justify-center w-4 h-4 rounded-full border transition-colors ${
                                isSelected
                                  ? 'bg-[#111111] border-[#111111] text-[#D4AF37]'
                                  : 'border-[#D6CFC0] bg-white'
                              }`}
                              aria-hidden="true"
                            >
                              {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                            </span>
                          </div>
                          <div className="flex-1 sm:w-full">
                            <span className="block text-sm font-semibold text-[#111111] whitespace-nowrap">
                              {option.label}
                            </span>
                          </div>
                          <span
                            className={`sm:hidden inline-flex items-center justify-center w-5 h-5 rounded-full border shrink-0 ${
                              isSelected
                                ? 'bg-[#111111] border-[#111111] text-[#D4AF37]'
                                : 'border-[#D6CFC0] bg-white'
                            }`}
                            aria-hidden="true"
                          >
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Field 2: Full Name (Optional) */}
                <div>
                  <label htmlFor="participant-name" className="block text-sm font-semibold text-[#111111]">
                    {t.form.nameLabel}{' '}
                    <span className="font-normal text-[#736D65] text-xs">{t.form.nameOptional}</span>
                  </label>
                  <input
                    id="participant-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={t.form.namePlaceholder}
                    className="mt-2 w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#DDD6C7] bg-white text-[#111111] placeholder:text-[#969087] text-base focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#D4AF37]/40 transition-colors"
                  />
                </div>

                {/* Field 3: Message (Required) */}
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor="feedback-message" className="block text-sm font-semibold text-[#111111]">
                      {t.form.messageLabel}{' '}
                      <span className="font-normal text-[#8C6A10] text-xs">{t.form.messageRequired}</span>
                    </label>
                    <span
                      id="message-counter"
                      className={`text-xs tabular-nums ${
                        isNearLimit ? 'text-[#9A3412] font-semibold' : 'text-[#736D65]'
                      }`}
                    >
                      {message.length} / {MAX_MESSAGE_LENGTH}
                    </span>
                  </div>

                  <textarea
                    ref={messageTextareaRef}
                    id="feedback-message"
                    name="message"
                    rows={5}
                    required
                    maxLength={MAX_MESSAGE_LENGTH}
                    value={message}
                    onChange={(event) => handleMessageChange(event.target.value)}
                    placeholder={t.form.messagePlaceholder}
                    aria-invalid={Boolean(activeErrorMessage)}
                    aria-describedby={
                      activeErrorMessage ? 'message-error message-counter' : 'message-counter'
                    }
                    className={`mt-2 w-full px-4 py-3.5 rounded-xl border bg-white text-[#111111] placeholder:text-[#969087] text-base leading-relaxed resize-y min-h-[140px] focus:outline-none focus:ring-2 transition-colors ${
                      activeErrorMessage
                        ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]/20'
                        : 'border-[#DDD6C7] focus:border-[#111111] focus:ring-[#D4AF37]/40'
                    }`}
                  />

                  {activeErrorMessage && (
                    <div
                      id="message-error"
                      role="alert"
                      className="mt-2.5 flex items-start gap-2 text-sm text-[#B91C1C]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{activeErrorMessage}</span>
                    </div>
                  )}
                </div>

                {/* Pre-redirect WhatsApp Instruction & Submit CTA */}
                <div className="pt-1 space-y-4">
                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed bg-[#FAF8F3] border border-[#E5E0D5] rounded-xl px-4 py-3">
                    {t.form.preRedirectBefore}
                    <strong className="font-semibold text-[#111111]">{t.form.preRedirectSend}</strong>
                    {t.form.preRedirectAfter}
                  </p>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3.5 rounded-xl bg-[#111111] text-white font-semibold text-base tracking-wide hover:bg-[#232320] active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2"
                  >
                    <span>{t.form.submitButton}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
