import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CountdownBanner } from '@/pages/cart/components/countdown-banner.component.tsx';
import { act, renderWithProviders, screen } from '@/tests/test-utils.tsx';

describe('CountdownBanner', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('starts at 05:00 with its label and message', () => {
        renderWithProviders(<CountdownBanner />);

        expect(screen.getByText('Time remaining')).toBeInTheDocument();
        expect(screen.getByText('Better act fast!')).toBeInTheDocument();
        expect(screen.getByText('05:00')).toBeInTheDocument();
    });

    it('counts down on its own', () => {
        renderWithProviders(<CountdownBanner />);

        act(() => {
            vi.advanceTimersByTime(61_000);
        });

        expect(screen.getByText('03:59')).toBeInTheDocument();
    });

    it('shows celebration emojis at 00:00 and stops', () => {
        renderWithProviders(<CountdownBanner />);

        act(() => {
            vi.advanceTimersByTime(300_000);
        });

        expect(screen.queryByText('00:00')).not.toBeInTheDocument();
        expect(screen.getByText('🎉🥳🎊')).toBeInTheDocument();
        const afterFinish = vi.getTimerCount();
        act(() => {
            vi.advanceTimersByTime(10_000);
        });
        expect(screen.getByText('🎉🥳🎊')).toBeInTheDocument();
        expect(vi.getTimerCount()).toBe(afterFinish);
    });

    it('clears its interval on unmount', () => {
        const { unmount } = renderWithProviders(<CountdownBanner />);
        const runningWhileMounted = vi.getTimerCount();

        unmount();

        expect(vi.getTimerCount()).toBeLessThan(runningWhileMounted);
    });
});
