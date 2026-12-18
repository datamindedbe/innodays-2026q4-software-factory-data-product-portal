import { readFileSync } from 'node:fs';
import { act } from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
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

    it('shows a Commits entry linking to the commits page', async () => {
        const router = createMemoryRouter([{ path: '*', element: <Sidebar /> }]);
        renderWithProviders(<RouterProvider router={router} />);

        const entry = await screen.findByText('Commits');
        expect(entry.closest('a')).toHaveAttribute('href', '/commits');
    });

    describe('shuffling', () => {
        afterEach(() => {
            vi.useRealTimers();
        });

        const menuOrder = () =>
            Array.from(document.querySelectorAll('.ant-menu-item')).map((item) => item.textContent ?? '');

        it('reshuffles the menu items every 2 seconds and keeps all of them', async () => {
            vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
            const router = createMemoryRouter([{ path: '*', element: <Sidebar /> }]);
            renderWithProviders(<RouterProvider router={router} />);

            await screen.findByText('Home');
            const initial = menuOrder();
            const seen = new Set<string>([initial.join()]);

            for (let i = 0; i < 10; i++) {
                act(() => {
                    vi.advanceTimersByTime(2000);
                });
                const order = menuOrder();
                expect([...order].sort()).toEqual([...initial].sort());
                seen.add(order.join());
            }

            expect(seen.size).toBeGreaterThan(1);
        });

        it('does not reshuffle before 2 seconds have passed', async () => {
            vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
            const router = createMemoryRouter([{ path: '*', element: <Sidebar /> }]);
            renderWithProviders(<RouterProvider router={router} />);

            await screen.findByText('Home');
            const initial = menuOrder();
            act(() => {
                vi.advanceTimersByTime(1999);
            });
            expect(menuOrder()).toEqual(initial);
        });

        it('clears the interval on unmount', async () => {
            vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
            const router = createMemoryRouter([{ path: '*', element: <Sidebar /> }]);
            const timersBefore = vi.getTimerCount();
            const { unmount } = renderWithProviders(<RouterProvider router={router} />);

            await screen.findByText('Home');
            const timersMounted = vi.getTimerCount();
            expect(timersMounted).toBeGreaterThan(timersBefore);
            unmount();
            expect(vi.getTimerCount()).toBeLessThan(timersMounted);
        });
    });
});
