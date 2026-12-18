import { act } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { LocalizedConfigProvider } from '@/components/layout/localized-config-provider/localized-config-provider.component.tsx';
import i18n from '@/tests/i18n.ts';
import { renderWithProviders, screen } from '@/tests/test-utils.tsx';

describe('LocalizedConfigProvider', () => {
    afterEach(async () => {
        await act(() => i18n.changeLanguage('en'));
    });

    it('is left to right in English', () => {
        renderWithProviders(<LocalizedConfigProvider>content</LocalizedConfigProvider>);

        expect(document.documentElement.dir).toBe('ltr');
        expect(document.documentElement.lang).toBe('en');
    });

    it('is right to left in Arabic', async () => {
        renderWithProviders(<LocalizedConfigProvider>content</LocalizedConfigProvider>);

        await act(() => i18n.changeLanguage('ar'));

        expect(document.documentElement.dir).toBe('rtl');
        expect(document.documentElement.lang).toBe('ar');
        expect(screen.getByText('content')).toBeInTheDocument();
    });

    it('returns to left to right in French', async () => {
        renderWithProviders(<LocalizedConfigProvider>content</LocalizedConfigProvider>);
        await act(() => i18n.changeLanguage('ar'));

        await act(() => i18n.changeLanguage('fr'));

        expect(document.documentElement.dir).toBe('ltr');
        expect(document.documentElement.lang).toBe('fr');
    });
});
