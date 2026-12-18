export const HOME_BACKGROUND_STORAGE_KEY = 'home-background-color';

export const HOME_BACKGROUND_PALETTE = [
    'var(--ant-red-1)',
    'var(--ant-green-1)',
    'var(--ant-red-2)',
    'var(--ant-green-2)',
];

export function pickHomeBackground(random: () => number = Math.random): string {
    const previous = localStorage.getItem(HOME_BACKGROUND_STORAGE_KEY);
    const candidates = HOME_BACKGROUND_PALETTE.filter((color) => color !== previous);
    const next = candidates[Math.floor(random() * candidates.length)];
    localStorage.setItem(HOME_BACKGROUND_STORAGE_KEY, next);
    return next;
}
