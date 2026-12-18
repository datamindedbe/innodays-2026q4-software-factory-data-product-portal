import { readFileSync } from 'node:fs';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { Sidebar } from '@/components/layout/sidebar/sidebar.component.tsx';
import { renderWithProviders, screen } from '@/tests/test-utils.tsx';

describe('Sidebar', () => {
    it('renders the portal icon with the black icon style', async () => {
        const router = createMemoryRouter([{ path: '*', element: <Sidebar /> }]);
        renderWithProviders(<RouterProvider router={router} />);

        await screen.findByText('Home');
        const icon = document.querySelector('.anticon:not([aria-label])') as HTMLElement;
        expect(icon.className).toMatch(/blackIcon/);
    });

    it('animates the portal icon', async () => {
        const router = createMemoryRouter([{ path: '*', element: <Sidebar /> }]);
        renderWithProviders(<RouterProvider router={router} />);

        await screen.findByText('Home');
        const icon = document.querySelector('.anticon:not([aria-label])') as HTMLElement;
        expect(icon.className).toMatch(/animatedIcon/);
    });

    it('pulses visibly and respects reduced motion', () => {
        const scss = readFileSync('src/components/layout/sidebar/sidebar.module.scss', 'utf8');
        expect(scss).toMatch(/scale\(1\.15\)/);
        expect(scss).toMatch(/animation: logo-pulse 2\.5s/);
        expect(scss).toMatch(/prefers-reduced-motion: reduce\)\s*{\s*animation: none;/);
    });
});
