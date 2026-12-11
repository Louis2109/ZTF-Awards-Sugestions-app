import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  formatWhatsAppMessage,
  MAX_MESSAGE_LENGTH,
  resolveParticipantName,
  validateFeedbackInput,
  WHATSAPP_BASE_URL,
} from './feedback';

test('validateFeedbackInput rejects empty and whitespace-only messages', () => {
  const emptyResult = validateFeedbackInput({
    category: 'Question',
    name: 'Alice',
    message: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.error);

  const whitespaceResult = validateFeedbackInput({
    category: 'Suggestion',
    name: '',
    message: '   \n\t  ',
  });
  assert.equal(whitespaceResult.valid, false);
  assert.ok(whitespaceResult.error);
});

test('validateFeedbackInput rejects messages longer than MAX_MESSAGE_LENGTH', () => {
  const tooLong = 'a'.repeat(MAX_MESSAGE_LENGTH + 1);
  const result = validateFeedbackInput({
    category: 'General Feedback',
    name: '',
    message: tooLong,
  });
  assert.equal(result.valid, false);
  assert.ok(result.error?.includes('1500'));
});

test('validateFeedbackInput accepts valid messages up to MAX_MESSAGE_LENGTH', () => {
  const exactMax = 'a'.repeat(MAX_MESSAGE_LENGTH);
  const result = validateFeedbackInput({
    category: 'Question',
    name: '',
    message: exactMax,
  });
  assert.equal(result.valid, true);
  assert.equal(result.error, null);
});

test('resolveParticipantName falls back to Anonymous when blank', () => {
  assert.equal(resolveParticipantName(''), 'Anonymous');
  assert.equal(resolveParticipantName('   '), 'Anonymous');
  assert.equal(resolveParticipantName('  Jean-Paul  '), 'Jean-Paul');
});

test('formatWhatsAppMessage builds exact template for named and anonymous submissions', () => {
  const anonymousMessage = formatWhatsAppMessage({
    category: 'Suggestion',
    name: '',
    message: 'Could we have simultaneous translation?\nThank you!',
  });

  assert.equal(
    anonymousMessage,
    [
      'Hello ZTF Awards Organizing Committee,',
      '',
      'I would like to share the following contribution.',
      '',
      'Category: Suggestion',
      'Name: Anonymous',
      '',
      'Message:',
      'Could we have simultaneous translation?\nThank you!',
      '',
      'Thank you.',
    ].join('\n'),
  );

  const namedMessage = formatWhatsAppMessage({
    category: 'General Feedback',
    name: 'Dr. Hélène Ndi',
    message: 'Cérémonie remarquable & inspirante.',
  });

  assert.ok(namedMessage.includes('Category: General Feedback'));
  assert.ok(namedMessage.includes('Name: Dr. Hélène Ndi'));
  assert.ok(namedMessage.includes('Cérémonie remarquable & inspirante.'));
});

test('buildWhatsAppUrl encodes accents, symbols, and line breaks cleanly', () => {
  const url = buildWhatsAppUrl({
    category: 'Question',
    name: 'Élodie & Marc',
    message: 'Ligne 1 : à bientôt!\nLigne 2 : 100% satisfait?',
  });

  assert.ok(url.startsWith(`${WHATSAPP_BASE_URL}?text=`));
  const encodedQuery = url.split('?text=')[1];
  assert.ok(!encodedQuery.includes('\n'));
  assert.ok(!encodedQuery.includes('&'));
  const decoded = decodeURIComponent(encodedQuery);
  assert.equal(
    decoded,
    formatWhatsAppMessage({
      category: 'Question',
      name: 'Élodie & Marc',
      message: 'Ligne 1 : à bientôt!\nLigne 2 : 100% satisfait?',
    }),
  );
});
