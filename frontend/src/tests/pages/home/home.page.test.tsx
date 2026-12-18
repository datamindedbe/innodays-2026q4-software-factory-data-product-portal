import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { Home } from '@/pages/home/home.page.tsx';
import { mockUserNotifications, notifiedUser } from '@/tests/mocks/userNotifications.ts';
import { mockUserPendingActions } from '@/tests/mocks/userPendingActions.ts';
import { byTextContent } from '@/tests/pages/home/text-content.ts';
import { renderWithProviders, screen } from '@/tests/test-utils.tsx';

describe('Home', () => {
    it('renders playful emojis in the quick actions texts but not in the buttons', async () => {
        mockUserPendingActions([]);
        mockUserNotifications([]);

        renderWithProviders(<Home />, { routerProps: { initialEntries: ['/'] }, currentUser: notifiedUser });

        expect(await screen.findByText(byTextContent('🤔 What would you like to do today?'))).toBeInTheDocument();
        expect(screen.getByText(byTextContent('🎯 Select your goal to get started'))).toBeInTheDocument();
        expect(screen.getByText(byTextContent('🔍 Discover Data Products'))).toBeInTheDocument();
        expect(screen.getByText(byTextContent('🛠️ Manage Products and Explorations'))).toBeInTheDocument();
        expect(screen.getByText(byTextContent('🗺️ Navigate Data Landscape'))).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Browse Marketplace/ })).toBeInTheDocument();
    });

    it('bolds every second letter of each word in the quick actions', async () => {
        mockUserPendingActions([]);
        mockUserNotifications([]);

        renderWithProviders(<Home />, { routerProps: { initialEntries: ['/'] }, currentUser: notifiedUser });

        const label = await screen.findByText(byTextContent('Browse Marketplace'));
        expect(Array.from(label.querySelectorAll('strong')).map((el) => el.textContent)).toEqual([
            'r',
            'w',
            'e',
            'a',
            'k',
            't',
            'l',
            'c',
        ]);
    });

    it('renders the page in Comic Sans', () => {
        const variables = readFileSync('src/styles/_variables.scss', 'utf8');
        expect(variables).toContain('$font-family-comic: "Comic Sans MS", "Comic Sans", "Comic Neue", cursive;');
        const scss = readFileSync('src/pages/home/home.module.scss', 'utf8');
        expect(scss).toMatch(/font-family: globals\.\$font-family-comic;/);
    });
});

describe('Home mascot', () => {
    it('renders the mascot', async () => {
        mockUserPendingActions([]);
        mockUserNotifications([]);

        renderWithProviders(<Home />, { routerProps: { initialEntries: ['/'] }, currentUser: notifiedUser });

        expect(await screen.findByLabelText('Dataminded mascot jumping around')).toBeInTheDocument();
    });
});
