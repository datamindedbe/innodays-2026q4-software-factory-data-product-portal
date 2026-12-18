import { beforeEach, describe, expect, it } from 'vitest';
import { LanguageSwitcher } from '@/components/layout/navbar/language-switcher/language-switcher.component.tsx';
import i18n from '@/tests/i18n.ts';
import { renderWithProviders, screen, userEvent, waitFor } from '@/tests/test-utils.tsx';
import { getStoredLanguage, LANGUAGE_STORAGE_KEY, Language } from '@/utils/language.helper.ts';

describe('LanguageSwitcher', () => {
    beforeEach(async () => {
        localStorage.clear();
        i18n.addResourceBundle('nl', 'translation', { Language: 'Taal' });
        await i18n.changeLanguage('en');
    });

    it('lists every language in its own language', async () => {
        const user = userEvent.setup();
        renderWithProviders(<LanguageSwitcher />);

        await user.click(screen.getByLabelText('Language'));

        expect(await screen.findAllByText('العربية')).not.toHaveLength(0);
        expect(screen.getAllByText('Nederlands')).not.toHaveLength(0);
        expect(screen.getAllByText('Français')).not.toHaveLength(0);
    });

    it('changes the rendered text and stores the choice', async () => {
        const user = userEvent.setup();
        renderWithProviders(<LanguageSwitcher />);
        expect(screen.getByLabelText('Language')).toBeInTheDocument();

        await user.click(screen.getByLabelText('Language'));
        await user.click(await screen.findByTitle('Nederlands'));

        await waitFor(() => expect(screen.getByLabelText('Taal')).toBeInTheDocument());
        expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('nl');
    });

    it('defaults to English when nothing is stored', () => {
        expect(getStoredLanguage()).toBe(Language.English);
    });

    it('reads the stored language back', () => {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, 'fr');
        expect(getStoredLanguage()).toBe(Language.French);
    });

    it('ignores an unsupported stored language', () => {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, 'de');
        expect(getStoredLanguage()).toBe(Language.English);
    });
});
