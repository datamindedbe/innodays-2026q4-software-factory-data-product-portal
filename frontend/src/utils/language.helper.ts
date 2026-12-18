import type { Locale } from 'antd/es/locale';
import arEG from 'antd/locale/ar_EG';
import enUS from 'antd/locale/en_US';
import frFR from 'antd/locale/fr_FR';
import nlNL from 'antd/locale/nl_NL';

export enum Language {
    English = 'en',
    Arabic = 'ar',
    Dutch = 'nl',
    French = 'fr',
}

export const ENGLISH_OVERRIDE = 'en-override';
export const LANGUAGE_STORAGE_KEY = 'language';

type Direction = 'ltr' | 'rtl';

export const LANGUAGES: { code: Language; label: string; direction: Direction; locale: Locale }[] = [
    { code: Language.English, label: 'English', direction: 'ltr', locale: enUS },
    { code: Language.Arabic, label: 'العربية', direction: 'rtl', locale: arEG },
    { code: Language.Dutch, label: 'Nederlands', direction: 'ltr', locale: nlNL },
    { code: Language.French, label: 'Français', direction: 'ltr', locale: frFR },
];

export function toLanguage(i18nLanguage: string | undefined): Language {
    const base = i18nLanguage?.split('-')[0];
    return LANGUAGES.find(({ code }) => code === base)?.code ?? Language.English;
}

export function toI18nLanguage(language: Language): string {
    return language === Language.English ? ENGLISH_OVERRIDE : language;
}

export function getLanguageSettings(i18nLanguage: string | undefined) {
    const code = toLanguage(i18nLanguage);
    return LANGUAGES.find((language) => language.code === code) ?? LANGUAGES[0];
}

export function getStoredLanguage(): Language {
    try {
        return toLanguage(localStorage.getItem(LANGUAGE_STORAGE_KEY) ?? undefined);
    } catch {
        return Language.English;
    }
}

export function storeLanguage(language: Language) {
    try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
        // storage unavailable: the choice only lasts for this session
    }
}
