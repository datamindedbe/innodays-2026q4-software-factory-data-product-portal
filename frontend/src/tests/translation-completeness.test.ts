import { describe, expect, it } from 'vitest';
import ar from '../../public/locales/ar/translation.json';
import en from '../../public/locales/en/translation.json';
import fr from '../../public/locales/fr/translation.json';
import nl from '../../public/locales/nl/translation.json';

const GLOSSARY_TERMS = [
    'Data Product',
    'Output Port',
    'Input Port',
    'Technical Asset',
    'Access Type',
    'Domain',
    'Exploration',
    'Marketplace',
];

const placeholders = (text: string) => (text.match(/\{\{[^}]*\}\}|<\/?[a-z0-9]+>/g) ?? []).sort();

describe.each([
    ['ar', ar],
    ['nl', nl],
    ['fr', fr],
])('%s translations', (_language, translations: Record<string, string>) => {
    it('covers every key of en', () => {
        const missing = Object.keys(en).filter((key) => !translations[key]);
        expect(missing).toEqual([]);
    });

    it('keeps the placeholders and tags of en', () => {
        Object.entries(en as Record<string, string>).forEach(([key, text]) => {
            expect(placeholders(translations[key]), `Key "${key}"`).toEqual(placeholders(text));
        });
    });

    it('keeps the glossary terms in their canonical form', () => {
        GLOSSARY_TERMS.forEach((term) => {
            const pattern = new RegExp(term, 'i');
            Object.entries(translations).forEach(([key, text]) => {
                const match = text.match(pattern);
                if (match) {
                    expect(match[0], `Key "${key}"`).toEqual(term);
                }
            });
        });
    });
});
