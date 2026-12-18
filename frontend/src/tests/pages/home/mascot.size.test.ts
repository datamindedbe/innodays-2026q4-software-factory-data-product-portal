import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const scss = readFileSync(resolve(__dirname, '../../../pages/home/components/mascot/mascot.module.scss'), 'utf8');

describe('Home mascot styles', () => {
    it('sizes the mascot to 192px', () => {
        expect(scss).toMatch(/svg\s*{\s*width:\s*12rem;\s*height:\s*12rem;/);
    });

    it('keeps the wander path on screen', () => {
        expect(scss).toMatch(/left:\s*calc\(\(100% - 16rem\) \* 0\.85\)/);
    });

    it('scales the hop height', () => {
        expect(scss).toMatch(/translate:\s*0 -8rem/);
    });

    it('stays non-interactive', () => {
        expect(scss).toMatch(/pointer-events:\s*none/);
    });

    it('bounces the paperclip out of phase with the mascot', () => {
        expect(scss).toMatch(/\.clip\s*{[^}]*animation:\s*bounce 1.1s/s);
    });

    it('keeps the hat on the hopping mascot and animates only without reduced motion', () => {
        expect(scss).toMatch(/\.hat\s*{[^}]*position:\s*absolute/s);
        expect(scss).toMatch(/@media \(prefers-reduced-motion: no-preference\)/);
    });
});
