import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const SITE_URL = 'https://flaimoiye.com/';

const LOCALE_MAP = {
  en: 'en_US',
  fr: 'fr_FR',
  ar: 'ar_MA',
  es: 'es_ES',
};

function setMeta(attribute, key, value) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', value);
}

function SeoMetadata() {
  const { t, i18n } = useTranslation();
  const language = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];
  const supportedLanguage = ['en', 'fr', 'ar', 'es'].includes(language) ? language : 'en';

  useEffect(() => {
    const title = t('seo.title');
    const description = t('seo.description');
    const locale = LOCALE_MAP[supportedLanguage];

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:locale', locale);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'KOFFI Flaimoiye',
      url: SITE_URL,
      jobTitle: 'Software Developer and Data Science Engineering Student',
      description,
      sameAs: [
        'https://github.com/flaimoiye225',
        'https://www.linkedin.com/in/koffi-flaimoy%C3%A9-marc-josu%C3%A9-88a95b361/',
      ],
      knowsAbout: [
        'Software development',
        'Web development',
        'Data science',
        'Artificial intelligence',
        'Machine learning',
      ],
    };

    let script = document.getElementById('person-structured-data');
    if (!script) {
      script = document.createElement('script');
      script.id = 'person-structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }, [supportedLanguage, t]);

  return null;
}

export default SeoMetadata;
