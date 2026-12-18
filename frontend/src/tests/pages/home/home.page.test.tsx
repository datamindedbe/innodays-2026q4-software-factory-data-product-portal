import { describe, expect, it } from 'vitest';
import { Home } from '@/pages/home/home.page.tsx';
import { mockUserNotifications, notifiedUser } from '@/tests/mocks/userNotifications.ts';
import { mockUserPendingActions } from '@/tests/mocks/userPendingActions.ts';
import { renderWithProviders, screen } from '@/tests/test-utils.tsx';

describe('Home', () => {
    it('renders Ant Design components with the home font family', async () => {
        mockUserPendingActions([]);
        mockUserNotifications([]);

        renderWithProviders(<Home />, { routerProps: { initialEntries: ['/'] }, currentUser: notifiedUser });

        await screen.findAllByRole('button');
        const css = Array.from(document.querySelectorAll('style'))
            .map((style) => style.textContent)
            .join('');
        expect(css).toContain('--ant-font-family:var(--home-font-family)');
    });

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
});
