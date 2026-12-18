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
    it('puts a Santa hat on the mascot', async () => {
        mockUserPendingActions([]);
        mockUserNotifications([]);

        renderWithProviders(<Home />, { routerProps: { initialEntries: ['/'] }, currentUser: notifiedUser });

        expect(await screen.findByLabelText('Santa hat')).toBeInTheDocument();
    });
    it('renders the paperclip companion', async () => {
        mockUserPendingActions([]);
        mockUserNotifications([]);

        renderWithProviders(<Home />, { routerProps: { initialEntries: ['/'] }, currentUser: notifiedUser });

        expect(await screen.findByLabelText('Paperclip companion bouncing around')).toBeInTheDocument();
    });
});

describe('Home innovation banner', () => {
    it('renders the banner text', async () => {
        mockUserPendingActions([]);
        mockUserNotifications([]);

        renderWithProviders(<Home />, { routerProps: { initialEntries: ['/'] }, currentUser: notifiedUser });

        expect(await screen.findByText('INNOVATION')).toBeInTheDocument();
    });
});

describe('Home Christmas greeting', () => {
    it('renders the greeting', async () => {
        mockUserPendingActions([]);
        mockUserNotifications([]);

        renderWithProviders(<Home />, { routerProps: { initialEntries: ['/'] }, currentUser: notifiedUser });

        expect(await screen.findByText('🎄 Merry Christmas and happy data sharing!')).toBeInTheDocument();
    });
});
