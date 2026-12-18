import { describe, expect, it } from 'vitest';
import { AlternateBold } from '@/components/alternate-bold/alternate-bold.tsx';
import { render } from '@/tests/test-utils.tsx';

function boldParts(text: string) {
    const { container } = render(<AlternateBold text={text} />);
    return {
        bold: Array.from(container.querySelectorAll('strong')).map((el) => el.textContent),
        content: container.textContent,
    };
}

describe('AlternateBold', () => {
    it('bolds letters 2, 4, 6 of a word', () => {
        expect(boldParts('Browse').bold).toEqual(['r', 'w', 'e']);
    });

    it('restarts counting at every word', () => {
        expect(boldParts('abc abc').bold).toEqual(['b', 'b']);
    });

    it('skips spaces, punctuation, digits and emoji', () => {
        const { bold, content } = boldParts('🔍 a1bc, (de)!');
        expect(bold).toEqual(['b', 'e']);
        expect(content).toBe('🔍 a1bc, (de)!');
    });

    it('works for non-latin letters', () => {
        expect(boldParts('éàü').bold).toEqual(['à']);
    });

    it('keeps the text content unchanged', () => {
        expect(boldParts('Find, understand, and access data.').content).toBe('Find, understand, and access data.');
    });
});
