import { theme } from 'antd';
import { describe, expect, it } from 'vitest';
import { datamindedThemeConfig } from '@/theme/antd-theme.ts';

const designToken = () => theme.getDesignToken(datamindedThemeConfig);

describe('datamindedThemeConfig', () => {
    it('uses the harmonised green as the success colour', () => {
        const token = designToken();

        expect(token.colorSuccess.toLowerCase()).toBe('#03753e');
        expect(token.colorSuccessBg.toLowerCase()).toBe('#e5faea');
        expect(token.colorSuccessBorder.toLowerCase()).toBe('#b6e7c4');
    });

    it('sets the light preset green shades in the algorithm, because Button ignores them in token', () => {
        const { algorithm } = datamindedThemeConfig;
        if (typeof algorithm !== 'function') throw new Error('Expected a single theme algorithm');

        const mapToken = algorithm(theme.defaultSeed);

        expect([mapToken.green1, mapToken.green2, mapToken.green3]).toEqual(['#E5FAEA', '#CFF2D9', '#B6E7C4']);
    });

    it('uses the same bright green for the sidebar and its menu popups', () => {
        const { Layout, Menu } = datamindedThemeConfig.components ?? {};

        expect(Layout?.siderBg).toBe('#00C853');
        expect(Menu?.darkItemBg).toBe('#00C853');
        expect(Menu?.darkPopupBg).toBe('#00C853');
    });

    it('uses dark menu text and icons that stay readable on the green sidebar', () => {
        const { Menu } = datamindedThemeConfig.components ?? {};

        expect(Menu?.darkItemColor).toBe('#000');
        expect(Menu?.darkItemHoverColor).toBe('#000');
        expect(Menu?.darkItemSelectedColor).toBe('#000');
        expect(Menu?.darkItemSelectedBg).toBe('rgba(0, 0, 0, 0.15)');
        expect(Menu?.darkItemHoverBg).toBe('rgba(0, 0, 0, 0.08)');
    });
});
