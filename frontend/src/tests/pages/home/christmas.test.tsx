import { afterEach, describe, expect, it, vi } from 'vitest';
import { Home } from '@/pages/home/home.page.tsx';
import { mockUserNotifications, notifiedUser } from '@/tests/mocks/userNotifications.ts';
import { mockUserPendingActions } from '@/tests/mocks/userPendingActions.ts';
import { renderWithProviders, screen } from '@/tests/test-utils.tsx';

function renderHome() {
    mockUserPendingActions([]);
    mockUserNotifications([]);
    renderWithProviders(<Home />, { routerProps: { initialEntries: ['/'] }, currentUser: notifiedUser });
}

describe('Home Christmas theme', () => {
    afterEach(() => vi.useRealTimers());

    it('shows snow and a Santa hat in December', async () => {
        vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 18) });
        renderHome();
        const snow = await screen.findByTestId('snowfall');
        expect(snow).toHaveAttribute('aria-hidden', 'true');
        expect(screen.getByTestId('santa-hat')).toBeInTheDocument();
    });

    it('shows neither outside December', async () => {
        vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 5, 18) });
        renderHome();
        await screen.findByLabelText('Dataminded mascot jumping around');
        expect(screen.queryByTestId('snowfall')).not.toBeInTheDocument();
        expect(screen.queryByTestId('santa-hat')).not.toBeInTheDocument();
    });
});
