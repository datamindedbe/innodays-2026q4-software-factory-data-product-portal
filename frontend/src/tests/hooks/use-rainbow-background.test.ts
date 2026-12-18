import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useRainbowBackground } from '@/hooks/use-rainbow-background.ts';
import { RAINBOW_PALETTE } from '@/theme/rainbow-background.ts';

const mockReducedMotion = (matches: boolean) => {
    window.matchMedia = ((query: string) => ({
        matches,
        media: query,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
    })) as unknown as typeof window.matchMedia;
};

describe('useRainbowBackground', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        mockReducedMotion(false);
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('starts on the first rainbow color', () => {
        const { result } = renderHook(() => useRainbowBackground(() => 0));
        expect(result.current).toBe(RAINBOW_PALETTE[0]);
    });

    it('advances through the rainbow and loops', () => {
        const { result } = renderHook(() => useRainbowBackground(() => 0));
        RAINBOW_PALETTE.slice(1).forEach((color) => {
            act(() => vi.advanceTimersByTime(2000));
            expect(result.current).toBe(color);
        });
        act(() => vi.advanceTimersByTime(2000));
        expect(result.current).toBe(RAINBOW_PALETTE[0]);
    });

    it('waits between 2 and 3 seconds per color', () => {
        const { result } = renderHook(() => useRainbowBackground(() => 0.999));
        act(() => vi.advanceTimersByTime(2998));
        expect(result.current).toBe(RAINBOW_PALETTE[0]);
        act(() => vi.advanceTimersByTime(1));
        expect(result.current).toBe(RAINBOW_PALETTE[1]);
    });

    it('clears the timer on unmount', () => {
        const { unmount } = renderHook(() => useRainbowBackground(() => 0));
        expect(vi.getTimerCount()).toBe(1);
        unmount();
        expect(vi.getTimerCount()).toBe(0);
    });

    it('stays static when reduced motion is preferred', () => {
        mockReducedMotion(true);
        const { result } = renderHook(() => useRainbowBackground(() => 0));
        expect(vi.getTimerCount()).toBe(0);
        act(() => vi.advanceTimersByTime(10000));
        expect(result.current).toBeUndefined();
    });
});
