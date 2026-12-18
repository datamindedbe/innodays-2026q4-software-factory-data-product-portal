import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const globals = readFileSync(resolve(__dirname, '../../styles/_globals.scss'), 'utf8');
const variables = readFileSync(resolve(__dirname, '../../styles/_variables.scss'), 'utf8');

describe('Global tilt', () => {
    it('defines the angle once as a variable', () => {
        expect(variables.match(/\$ui-tilt-angle:\s*2deg;/g)).toHaveLength(1);
    });

    it('rotates the body so portaled overlays tilt too', () => {
        expect(globals).toMatch(/body\s*{[^}]*transform:\s*rotate\(variables\.\$ui-tilt-angle\)/s);
    });

    it('clips the rotated corners', () => {
        expect(globals).toMatch(/html\s*{[^}]*overflow:\s*hidden/s);
    });

    it('does not hard-code the angle in globals', () => {
        expect(globals).not.toMatch(/2deg/);
    });
});
