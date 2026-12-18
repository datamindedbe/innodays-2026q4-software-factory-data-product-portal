export const HOME_BACKGROUND_STORAGE_KEY = 'home-background-color';

export const HOME_BACKGROUND_PALETTE = [
    'var(--ant-blue-1)',
    'var(--ant-green-1)',
    'var(--ant-gold-1)',
    'var(--ant-purple-1)',
    'var(--ant-cyan-1)',
    'var(--ant-magenta-1)',
];

export function pickHomeBackground(random: () => number = Math.random): string {
    const previous = localStorage.getItem(HOME_BACKGROUND_STORAGE_KEY);
    const candidates = HOME_BACKGROUND_PALETTE.filter((color) => color !== previous);
    const next = candidates[Math.floor(random() * candidates.length)];
    localStorage.setItem(HOME_BACKGROUND_STORAGE_KEY, next);
    return next;
}
