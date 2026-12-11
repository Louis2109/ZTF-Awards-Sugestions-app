import { TRANSLATIONS, type Language } from './i18n';

export type FeedbackCategory = 'Question' | 'Suggestion' | 'General Feedback';

export interface FeedbackCategoryOption {
  id: FeedbackCategory;
  label: string;
  description: string;
}

export function getFeedbackCategories(lang: Language = 'en'): readonly FeedbackCategoryOption[] {
  const dict = TRANSLATIONS[lang].categories;
  return [
    {
      id: 'Question',
      label: dict.Question.label,
      description: dict.Question.description,
    },
    {
      id: 'Suggestion',
      label: dict.Suggestion.label,
      description: dict.Suggestion.description,
    },
    {
      id: 'General Feedback',
      label: dict['General Feedback'].label,
      description: dict['General Feedback'].description,
    },
  ];
}

export const WHATSAPP_NUMBER = '237670973535';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const MAX_MESSAGE_LENGTH = 1500;

export interface FeedbackInput {
  category: FeedbackCategory;
  name: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  error: string | null;
}

export function validateFeedbackInput(input: FeedbackInput, lang: Language = 'en'): ValidationResult {
  const dict = TRANSLATIONS[lang].form;
  const trimmedMessage = input.message.trim();

  if (!trimmedMessage) {
    return {
      valid: false,
      error: dict.emptyMessageError,
    };
  }

  if (input.message.length > MAX_MESSAGE_LENGTH) {
    return {
      valid: false,
      error: dict.maxLengthError(MAX_MESSAGE_LENGTH),
    };
  }

  return {
    valid: true,
    error: null,
  };
}

export function resolveParticipantName(rawName: string, lang: Language = 'en'): string {
  const trimmed = rawName.trim();
  if (trimmed.length > 0) return trimmed;
  return lang === 'fr' ? 'Anonyme' : 'Anonymous';
}

export function formatWhatsAppMessage(input: FeedbackInput, lang: Language = 'en'): string {
  const participantName = resolveParticipantName(input.name, lang);
  const cleanMessage = input.message.trim();
  const categoryLabel = TRANSLATIONS[lang].categories[input.category].label;

  if (lang === 'fr') {
    return [
      "Bonjour au Comité d'Organisation des ZTF Awards,",
      '',
      'Je souhaite partager la contribution suivante.',
      '',
      `Catégorie : ${categoryLabel}`,
      `Nom : ${participantName}`,
      '',
      'Message :',
      cleanMessage,
      '',
      'Merci.',
    ].join('\n');
  }

  return [
    'Hello ZTF Awards Organizing Committee,',
    '',
    'I would like to share the following contribution.',
    '',
    `Category: ${categoryLabel}`,
    `Name: ${participantName}`,
    '',
    'Message:',
    cleanMessage,
    '',
    'Thank you.',
  ].join('\n');
}

export function buildWhatsAppUrl(input: FeedbackInput, lang: Language = 'en'): string {
  const formattedMessage = formatWhatsAppMessage(input, lang);
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(formattedMessage)}`;
}
