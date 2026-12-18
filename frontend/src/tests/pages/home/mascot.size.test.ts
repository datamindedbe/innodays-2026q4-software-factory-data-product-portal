import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const scss = readFileSync(resolve(__dirname, '../../../pages/home/components/mascot/mascot.module.scss'), 'utf8');

describe('Home mascot styles', () => {
    it('sizes the mascot to 192px', () => {
        expect(scss).toMatch(/svg\s*{\s*width:\s*12rem;\s*height:\s*12rem;/);
    });

    it('keeps the wander path on screen', () => {
        expect(scss).toMatch(/left:\s*calc\(\(100% - 21rem\) \* 0\.85\)/);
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

    it('floats the snowflake out of phase with the mascot and paperclip', () => {
        expect(scss).toMatch(/\.snowflake\s*{[^}]*animation:\s*float 2.3s/s);
    });
});
