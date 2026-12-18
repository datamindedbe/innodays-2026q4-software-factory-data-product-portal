import { beforeEach, describe, expect, it } from 'vitest';
import { isChristmasSeason } from '@/theme/christmas.ts';
import { CHRISTMAS_BACKGROUND_PALETTE, HOME_BACKGROUND_PALETTE, pickHomeBackground } from '@/theme/home-background.ts';

describe('isChristmasSeason', () => {
    it('is true in December', () => {
        expect(isChristmasSeason(new Date(2026, 11, 1))).toBe(true);
        expect(isChristmasSeason(new Date(2026, 11, 31))).toBe(true);
    });
    it('is false outside December', () => {
        expect(isChristmasSeason(new Date(2026, 10, 30))).toBe(false);
        expect(isChristmasSeason(new Date(2027, 0, 1))).toBe(false);
    });
});

describe('pickHomeBackground', () => {
    beforeEach(() => localStorage.clear());

    it('uses the Christmas palette in December', () => {
        const color = pickHomeBackground(() => 0, new Date(2026, 11, 10));
        expect(CHRISTMAS_BACKGROUND_PALETTE).toContain(color);
        expect(HOME_BACKGROUND_PALETTE).toContain('var(--ant-green-1)');
        expect(CHRISTMAS_BACKGROUND_PALETTE).toEqual(['var(--ant-red-1)', 'var(--ant-green-1)']);
    });
    it('uses the regular palette outside December', () => {
        const color = pickHomeBackground(() => 0, new Date(2026, 5, 10));
        expect(HOME_BACKGROUND_PALETTE).toContain(color);
    });
});
