import test from 'node:test';
import assert from 'node:assert/strict';
import { detectDefaultLanguage, normalizeLanguageTag } from './i18n';

test('normalizeLanguageTag handles French and English regional variants', () => {
  assert.equal(normalizeLanguageTag('fr'), 'fr');
  assert.equal(normalizeLanguageTag('fr-FR'), 'fr');
  assert.equal(normalizeLanguageTag('fr-CM'), 'fr');
  assert.equal(normalizeLanguageTag('en-US'), 'en');
  assert.equal(normalizeLanguageTag('en-GB'), 'en');
  assert.equal(normalizeLanguageTag('es-ES'), null);
});

test('detectDefaultLanguage prioritizes query string, then stored preference, then browser language', () => {
  assert.equal(
    detectDefaultLanguage({
      search: '?lang=fr',
      storedLang: 'en',
      navigatorLanguage: 'en-US',
    }),
    'fr',
  );

  assert.equal(
    detectDefaultLanguage({
      storedLang: 'en',
      navigatorLanguage: 'fr-FR',
    }),
    'en',
  );

  assert.equal(
    detectDefaultLanguage({
      navigatorLanguages: ['fr-CM', 'en-US'],
    }),
    'fr',
  );

  assert.equal(
    detectDefaultLanguage({
      navigatorLanguages: ['de-DE', 'fr-FR'],
    }),
    'fr',
  );

  assert.equal(
    detectDefaultLanguage({
      navigatorLanguages: ['es-ES'],
      navigatorLanguage: 'es-ES',
    }),
    'en',
  );
});
