import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { Home } from '@/pages/home/home.page.tsx';
import { mockUserNotifications, notifiedUser } from '@/tests/mocks/userNotifications.ts';
import { mockUserPendingActions } from '@/tests/mocks/userPendingActions.ts';
import { renderWithProviders, screen } from '@/tests/test-utils.tsx';

describe('Home', () => {
    it('renders playful emojis in the quick actions texts but not in the buttons', async () => {
        mockUserPendingActions([]);
        mockUserNotifications([]);

        renderWithProviders(<Home />, { routerProps: { initialEntries: ['/'] }, currentUser: notifiedUser });

        expect(await screen.findByText('🤔 What would you like to do today?')).toBeInTheDocument();
        expect(screen.getByText('🎯 Select your goal to get started')).toBeInTheDocument();
        expect(screen.getByText('🔍 Discover Data Products')).toBeInTheDocument();
        expect(screen.getByText('🛠️ Manage Products and Explorations')).toBeInTheDocument();
        expect(screen.getByText('🗺️ Navigate Data Landscape')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Browse Marketplace/ })).toBeInTheDocument();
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

describe('Home rainbow', () => {
    it('uses rainbow colors on the quick actions and a rainbow gradient on the page', () => {
        const quickActions = readFileSync('src/pages/home/components/quick-actions/quick-actions.module.scss', 'utf8');
        for (const color of ['red', 'orange', 'yellow', 'green', 'blue', 'violet']) {
            expect(quickActions).toContain(`$color-${color}-primary:`);
        }
        const tsx = readFileSync('src/pages/home/components/quick-actions/quick-actions.tsx', 'utf8');
        expect(tsx).toContain("color: 'red'");
        expect(tsx).toContain("color: 'yellow'");
        expect(tsx).toContain("color: 'violet'");
        const home = readFileSync('src/pages/home/home.module.scss', 'utf8');
        expect(home).toMatch(/linear-gradient\([^;]*#ef4444[^;]*#8b5cf6/s);
    });
});
