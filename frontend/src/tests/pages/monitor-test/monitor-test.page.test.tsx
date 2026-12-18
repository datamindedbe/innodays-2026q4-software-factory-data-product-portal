import { Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';
import { QuickActions } from '@/pages/home/components/quick-actions/quick-actions.tsx';
import { detectDisplayCapabilities } from '@/pages/monitor-test/display-capabilities.ts';
import { MonitorTest } from '@/pages/monitor-test/monitor-test.page.tsx';
import { renderWithProviders, screen, userEvent } from '@/tests/test-utils.tsx';
import { ApplicationPaths } from '@/types/navigation.ts';

const matchMediaFor = (supported: string[]) => (query: string) =>
    ({ matches: supported.includes(query) }) as MediaQueryList;

describe('detectDisplayCapabilities', () => {
    it('reports HDR and wide gamut when the media queries match', () => {
        const result = detectDisplayCapabilities(matchMediaFor(['(dynamic-range: high)', '(color-gamut: p3)']));
        expect(result).toEqual({ hdr: true, wideGamut: true });
    });

    it('reports neither when the media queries do not match', () => {
        expect(detectDisplayCapabilities(matchMediaFor([]))).toEqual({ hdr: false, wideGamut: false });
    });
});

describe('Monitor test page', () => {
    it('renders all pattern sections', () => {
        renderWithProviders(<MonitorTest />);
        for (const title of ['Brightness', 'Contrast', 'Colour', 'Gradient banding', 'HDR']) {
            expect(screen.getByText(title)).toBeInTheDocument();
        }
        expect(screen.getAllByTestId('contrast-step')).toHaveLength(16);
        expect(screen.getAllByTestId('color-bar')).toHaveLength(8);
    });

    it('shows the fullscreen toggle only when the Fullscreen API is available', () => {
        const original = document.fullscreenEnabled;
        Object.defineProperty(document, 'fullscreenEnabled', { configurable: true, value: false });
        const { unmount } = renderWithProviders(<MonitorTest />);
        expect(screen.queryByText('Enter fullscreen')).not.toBeInTheDocument();
        unmount();
        Object.defineProperty(document, 'fullscreenEnabled', { configurable: true, value: true });
        renderWithProviders(<MonitorTest />);
        expect(screen.getByText('Enter fullscreen')).toBeInTheDocument();
        Object.defineProperty(document, 'fullscreenEnabled', { configurable: true, value: original });
    });
});

describe('Home monitor test card', () => {
    it('navigates to the monitor test page', async () => {
        renderWithProviders(
            <Routes>
                <Route path={ApplicationPaths.Home} element={<QuickActions />} />
                <Route path={ApplicationPaths.MonitorTest} element={<MonitorTest />} />
            </Routes>,
            { routerProps: { initialEntries: ['/'] } },
        );
        await userEvent.setup().click(screen.getByText('Open Monitor Test'));
        expect(await screen.findByText('Gradient banding')).toBeInTheDocument();
    });
});
