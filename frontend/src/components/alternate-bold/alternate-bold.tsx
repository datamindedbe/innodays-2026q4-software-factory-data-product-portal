import type { ReactNode } from 'react';

const LETTER = /^\p{L}$/u;

export function alternateBold(text: string): ReactNode[] {
    const nodes: ReactNode[] = [];
    let plain = '';
    let position = 0;
    for (const char of text) {
        if (/\s/u.test(char)) position = 0;
        if (LETTER.test(char)) {
            position += 1;
            if (position % 2 === 0) {
                if (plain) nodes.push(plain);
                plain = '';
                nodes.push(<strong key={nodes.length}>{char}</strong>);
                continue;
            }
        }
        plain += char;
    }
    if (plain) nodes.push(plain);
    return nodes;
}

export function AlternateBold({ text }: { text: string }) {
    return <>{alternateBold(text)}</>;
}
