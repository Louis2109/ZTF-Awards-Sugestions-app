export type FeedbackCategory = 'Question' | 'Suggestion' | 'General Feedback';

export interface FeedbackCategoryOption {
  id: FeedbackCategory;
  label: string;
  description: string;
}

export const FEEDBACK_CATEGORIES: readonly FeedbackCategoryOption[] = [
  {
    id: 'Question',
    label: 'Question',
    description: 'Ask about the ceremony, program, or award criteria.',
  },
  {
    id: 'Suggestion',
    label: 'Suggestion',
    description: 'Propose an improvement or idea for future editions.',
  },
  {
    id: 'General Feedback',
    label: 'General Feedback',
    description: 'Share your impressions or appreciation with the team.',
  },
] as const;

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

export function validateFeedbackInput(input: FeedbackInput): ValidationResult {
  const trimmedMessage = input.message.trim();

  if (!trimmedMessage) {
    return {
      valid: false,
      error: 'Please enter your question, suggestion, or feedback before continuing.',
    };
  }

  if (input.message.length > MAX_MESSAGE_LENGTH) {
    return {
      valid: false,
      error: `Your message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`,
    };
  }

  return {
    valid: true,
    error: null,
  };
}

export function resolveParticipantName(rawName: string): string {
  const trimmed = rawName.trim();
  return trimmed.length > 0 ? trimmed : 'Anonymous';
}

export function formatWhatsAppMessage(input: FeedbackInput): string {
  const participantName = resolveParticipantName(input.name);
  const cleanMessage = input.message.trim();

  return [
    'Hello ZTF Awards Organizing Committee,',
    '',
    'I would like to share the following contribution.',
    '',
    `Category: ${input.category}`,
    `Name: ${participantName}`,
    '',
    'Message:',
    cleanMessage,
    '',
    'Thank you.',
  ].join('\n');
}

export function buildWhatsAppUrl(input: FeedbackInput): string {
  const formattedMessage = formatWhatsAppMessage(input);
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(formattedMessage)}`;
}
