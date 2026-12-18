import { beforeEach, describe, expect, it } from 'vitest';
import { HOME_BACKGROUND_PALETTE, HOME_BACKGROUND_STORAGE_KEY, pickHomeBackground } from '@/theme/home-background.ts';

describe('pickHomeBackground', () => {
    beforeEach(() => localStorage.clear());

    it('picks a palette color and persists it', () => {
        const color = pickHomeBackground();
        expect(HOME_BACKGROUND_PALETTE).toContain(color);
        expect(localStorage.getItem(HOME_BACKGROUND_STORAGE_KEY)).toBe(color);
    });

    it('only uses Christmas reds and greens', () => {
        expect(HOME_BACKGROUND_PALETTE.length).toBeGreaterThan(1);
        for (const color of HOME_BACKGROUND_PALETTE) {
            expect(color).toMatch(/^var\(--ant-(red|green)-\d+\)$/);
        }
    });

    it('never repeats the previously stored color', () => {
        for (const previous of HOME_BACKGROUND_PALETTE) {
            localStorage.setItem(HOME_BACKGROUND_STORAGE_KEY, previous);
            expect(pickHomeBackground(() => 0)).not.toBe(previous);
            localStorage.setItem(HOME_BACKGROUND_STORAGE_KEY, previous);
            expect(pickHomeBackground(() => 0.999)).not.toBe(previous);
        }
    });
});
