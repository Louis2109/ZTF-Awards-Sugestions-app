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

test('validateFeedbackInput rejects empty and whitespace-only messages in EN and FR', () => {
  const emptyResult = validateFeedbackInput(
    { category: 'Question', name: 'Alice', message: '' },
    'en',
  );
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.error?.includes('Please enter'));

  const emptyFrench = validateFeedbackInput(
    { category: 'Suggestion', name: '', message: '   \n\t  ' },
    'fr',
  );
  assert.equal(emptyFrench.valid, false);
  assert.ok(emptyFrench.error?.includes('Veuillez saisir'));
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

test('resolveParticipantName falls back to Anonymous or Anonyme when blank', () => {
  assert.equal(resolveParticipantName('', 'en'), 'Anonymous');
  assert.equal(resolveParticipantName('   ', 'fr'), 'Anonyme');
  assert.equal(resolveParticipantName('  Jean-Paul  ', 'fr'), 'Jean-Paul');
});

test('formatWhatsAppMessage builds exact EN and FR templates', () => {
  const anonymousEn = formatWhatsAppMessage(
    {
      category: 'Suggestion',
      name: '',
      message: 'Could we have simultaneous translation?\nThank you!',
    },
    'en',
  );

  assert.equal(
    anonymousEn,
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

  const anonymousFr = formatWhatsAppMessage(
    {
      category: 'General Feedback',
      name: '',
      message: 'Cérémonie inspirante.',
    },
    'fr',
  );

  assert.ok(anonymousFr.includes("Bonjour au Comité d'Organisation des ZTF Awards,"));
  assert.ok(anonymousFr.includes('Catégorie : Avis général'));
  assert.ok(anonymousFr.includes('Nom : Anonyme'));
});

test('buildWhatsAppUrl encodes accents, symbols, and line breaks cleanly', () => {
  const url = buildWhatsAppUrl(
    {
      category: 'Question',
      name: 'Élodie & Marc',
      message: 'Ligne 1 : à bientôt!\nLigne 2 : 100% satisfait?',
    },
    'fr',
  );

  assert.ok(url.startsWith(`${WHATSAPP_BASE_URL}?text=`));
  const encodedQuery = url.split('?text=')[1];
  assert.ok(!encodedQuery.includes('\n'));
  assert.ok(!encodedQuery.includes('&'));
  const decoded = decodeURIComponent(encodedQuery);
  assert.equal(
    decoded,
    formatWhatsAppMessage(
      {
        category: 'Question',
        name: 'Élodie & Marc',
        message: 'Ligne 1 : à bientôt!\nLigne 2 : 100% satisfait?',
      },
      'fr',
    ),
  );
});
