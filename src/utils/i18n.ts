export type Language = 'en' | 'fr';

export const LANG_STORAGE_KEY = 'ztf_awards_lang';

export function normalizeLanguageTag(tag?: string | null): Language | null {
  if (!tag) return null;
  const lower = tag.trim().toLowerCase();
  if (lower === 'fr' || lower.startsWith('fr-') || lower.startsWith('fr_')) {
    return 'fr';
  }
  if (lower === 'en' || lower.startsWith('en-') || lower.startsWith('en_')) {
    return 'en';
  }
  return null;
}

export function detectDefaultLanguage(options?: {
  search?: string;
  storedLang?: string | null;
  navigatorLanguages?: readonly string[];
  navigatorLanguage?: string;
}): Language {
  if (options?.search) {
    try {
      const params = new URLSearchParams(options.search);
      const fromQuery = normalizeLanguageTag(params.get('lang'));
      if (fromQuery) return fromQuery;
    } catch {
      // Ignore malformed query string
    }
  }

  const fromStorage = normalizeLanguageTag(options?.storedLang);
  if (fromStorage) return fromStorage;

  const browserLangs = [
    ...(options?.navigatorLanguages ?? []),
    ...(options?.navigatorLanguage ? [options.navigatorLanguage] : []),
  ];

  for (const candidate of browserLangs) {
    const matched = normalizeLanguageTag(candidate);
    if (matched) return matched;
  }

  return 'en';
}

export interface Translations {
  documentTitle: string;
  brandTitle: string;
  brandSubtitle: string;
  languageLabel: string;
  hero: {
    heading: string;
    subtitle: string;
    cta: string;
  };
  aside: {
    eyebrow: string;
    heading: string;
    description: string;
    howItWorks: string;
    step1: string;
    step2: string;
    step3Before: string;
    step3Action: string;
    step3Middle: string;
    step3Send: string;
    step3After: string;
    officialWhatsapp: string;
  };
  categories: {
    Question: { label: string; description: string };
    Suggestion: { label: string; description: string };
    'General Feedback': { label: string; description: string };
  };
  form: {
    categoryLegend: string;
    nameLabel: string;
    nameOptional: string;
    namePlaceholder: string;
    messageLabel: string;
    messageRequired: string;
    messagePlaceholder: string;
    emptyMessageError: string;
    maxLengthError: (max: number) => string;
    preRedirectBefore: string;
    preRedirectSend: string;
    preRedirectAfter: string;
    submitButton: string;
  };
  handoff: {
    heading: string;
    descriptionBefore: string;
    descriptionSend: string;
    descriptionAfter: string;
    categoryMeta: string;
    nameMeta: string;
    openWhatsappButton: string;
    editButton: string;
    newFeedbackButton: string;
  };
  footer: {
    quote: string;
    navigationTitle: string;
    feedbackFormLink: string;
    backToTopLink: string;
    switchLanguageLabel: string;
    committeeTitle: string;
    whatsappAction: string;
    channelNote: string;
    copyright: string;
    eventChannel: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    documentTitle: 'ZTF Awards — Your Voice Matters | Event Feedback & Q&A',
    brandTitle: 'ZTF AWARDS',
    brandSubtitle: "Prix d'Excellence Zacharias Tanee Fomum",
    languageLabel: 'Language',
    hero: {
      heading: 'Your Voice Matters.',
      subtitle:
        'Your questions, ideas and suggestions help us make the ZTF Awards experience even better.',
      cta: 'Share Your Feedback',
    },
    aside: {
      eyebrow: 'Organizing Committee Desk',
      heading: 'Send Your Contribution',
      description:
        'Every question and suggestion goes directly to the ZTF Awards organizing team so we can respond promptly and elevate each edition.',
      howItWorks: 'How it works',
      step1: 'Choose whether you are asking a question, proposing a suggestion, or sharing feedback.',
      step2: 'Optionally include your name, or leave it blank to contribute anonymously.',
      step3Before: 'Tap ',
      step3Action: 'Continue on WhatsApp',
      step3Middle: ', then press ',
      step3Send: 'Send',
      step3After: ' inside WhatsApp to deliver your message.',
      officialWhatsapp: 'Official Committee WhatsApp',
    },
    categories: {
      Question: {
        label: 'Question',
        description: 'Ask about the ceremony, program, or award criteria.',
      },
      Suggestion: {
        label: 'Suggestion',
        description: 'Propose an improvement or idea for future editions.',
      },
      'General Feedback': {
        label: 'General Feedback',
        description: 'Share your impressions or appreciation with the team.',
      },
    },
    form: {
      categoryLegend: 'Feedback category',
      nameLabel: 'Full name',
      nameOptional: '(Optional)',
      namePlaceholder: 'Enter your name',
      messageLabel: 'Message',
      messageRequired: '(Required)',
      messagePlaceholder: 'Write your question or suggestion here...',
      emptyMessageError: 'Please enter your question, suggestion, or feedback before continuing.',
      maxLengthError: (max) => `Your message cannot exceed ${max} characters.`,
      preRedirectBefore:
        'WhatsApp will open with your message prefilled. You will simply need to press ',
      preRedirectSend: 'Send',
      preRedirectAfter: ' in WhatsApp to submit your contribution.',
      submitButton: 'Continue on WhatsApp',
    },
    handoff: {
      heading: 'Your message is ready for WhatsApp',
      descriptionBefore:
        'WhatsApp will open with your contribution prefilled. Please remember to press ',
      descriptionSend: 'Send',
      descriptionAfter: ' inside WhatsApp to transmit it to the organizing committee.',
      categoryMeta: 'Category:',
      nameMeta: 'Name:',
      openWhatsappButton: 'Open WhatsApp & Press Send',
      editButton: 'Edit Message',
      newFeedbackButton: 'Write New Feedback',
    },
    footer: {
      quote: '“Thank you for contributing to excellence.”',
      navigationTitle: 'Quick Links',
      feedbackFormLink: 'Feedback Form',
      backToTopLink: 'Back to Top',
      switchLanguageLabel: 'Version française',
      committeeTitle: 'Organizing Committee',
      whatsappAction: 'Message on WhatsApp',
      channelNote: 'Direct WhatsApp channel · No account required',
      copyright: "© 2026 ZTF Awards — Prix d'Excellence Zacharias Tanee Fomum",
      eventChannel: 'Official Event Feedback Service',
    },
  },
  fr: {
    documentTitle: 'ZTF Awards — Votre Voix Compte | Questions & Suggestions',
    brandTitle: 'ZTF AWARDS',
    brandSubtitle: "Prix d'Excellence Zacharias Tanee Fomum",
    languageLabel: 'Langue',
    hero: {
      heading: 'Votre Voix Compte.',
      subtitle:
        "Vos questions, idées et suggestions nous aident à rendre l'expérience des ZTF Awards encore meilleure.",
      cta: 'Partager votre avis',
    },
    aside: {
      eyebrow: "Comité d'Organisation",
      heading: 'Transmettre votre contribution',
      description:
        "Chaque question et suggestion est transmise directement à l'équipe d'organisation des ZTF Awards afin de vous répondre rapidement et d'améliorer chaque édition.",
      howItWorks: 'Comment cela fonctionne',
      step1: 'Choisissez si vous posez une question, proposez une suggestion ou partagez un avis.',
      step2: 'Indiquez votre nom si vous le souhaitez, ou laissez vide pour rester anonyme.',
      step3Before: 'Appuyez sur ',
      step3Action: 'Continuer sur WhatsApp',
      step3Middle: ', puis appuyez sur ',
      step3Send: 'Envoyer',
      step3After: ' dans WhatsApp pour transmettre votre message.',
      officialWhatsapp: 'WhatsApp Officiel du Comité',
    },
    categories: {
      Question: {
        label: 'Question',
        description: 'Interroger le comité sur la cérémonie, le programme ou les prix.',
      },
      Suggestion: {
        label: 'Suggestion',
        description: 'Proposer une amélioration ou une idée pour les prochaines éditions.',
      },
      'General Feedback': {
        label: 'Avis général',
        description: "Partager vos impressions ou encouragements avec l'équipe.",
      },
    },
    form: {
      categoryLegend: 'Catégorie de contribution',
      nameLabel: 'Nom complet',
      nameOptional: '(Optionnel)',
      namePlaceholder: 'Entrez votre nom',
      messageLabel: 'Message',
      messageRequired: '(Requis)',
      messagePlaceholder: 'Écrivez votre question ou suggestion ici...',
      emptyMessageError:
        'Veuillez saisir votre question, suggestion ou avis avant de continuer.',
      maxLengthError: (max) => `Votre message ne peut pas dépasser ${max} caractères.`,
      preRedirectBefore:
        'WhatsApp va s’ouvrir avec votre message prérempli. Il vous suffira d’appuyer sur ',
      preRedirectSend: 'Envoyer',
      preRedirectAfter: ' dans WhatsApp pour transmettre votre contribution.',
      submitButton: 'Continuer sur WhatsApp',
    },
    handoff: {
      heading: 'Votre message est prêt pour WhatsApp',
      descriptionBefore:
        'WhatsApp va s’ouvrir avec votre contribution préremplie. N’oubliez pas d’appuyer sur ',
      descriptionSend: 'Envoyer',
      descriptionAfter: ' dans WhatsApp pour le transmettre au comité d’organisation.',
      categoryMeta: 'Catégorie :',
      nameMeta: 'Nom :',
      openWhatsappButton: 'Ouvrir WhatsApp et Envoyer',
      editButton: 'Modifier le message',
      newFeedbackButton: 'Nouveau message',
    },
    footer: {
      quote: '« Merci de contribuer à l’excellence. »',
      navigationTitle: 'Accès rapide',
      feedbackFormLink: 'Formulaire',
      backToTopLink: 'Haut de page',
      switchLanguageLabel: 'English version',
      committeeTitle: "Comité d'Organisation",
      whatsappAction: 'Écrire sur WhatsApp',
      channelNote: 'Canal WhatsApp direct · Aucune inscription requise',
      copyright: "© 2026 ZTF Awards — Prix d'Excellence Zacharias Tanee Fomum",
      eventChannel: "Service officiel de retours de l'événement",
    },
  },
};
