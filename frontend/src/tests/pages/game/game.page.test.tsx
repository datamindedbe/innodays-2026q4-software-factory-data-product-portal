import { describe, expect, it } from 'vitest';
import { Game } from '@/pages/game/game.page.tsx';
import { mockDataProductsHttp } from '@/tests/mocks/dataProducts.ts';
import { mockGetOutputPorts } from '@/tests/mocks/outputPorts.ts';
import { fireEvent, renderWithProviders, screen, userEvent } from '@/tests/test-utils.tsx';

const renderGame = () => renderWithProviders(<Game />, { routerProps: { initialEntries: ['/game'] } });

describe('Game', () => {
    it('renders a card referencing a real Data Product', async () => {
        mockDataProductsHttp();
        mockGetOutputPorts();
        renderGame();

        expect(await screen.findByText(/The Data Product Sales Analytics asks for budget/)).toBeInTheDocument();
        expect(screen.getByText('Quality')).toBeInTheDocument();
    });

    it('falls back to generic cards when the portal has no data', async () => {
        mockDataProductsHttp([]);
        mockGetOutputPorts([]);
        renderGame();

        expect(await screen.findByText(/A team wants to publish a new Data Product/)).toBeInTheDocument();
        expect(screen.getByText(/little data yet/)).toBeInTheDocument();
    });

    it('applies the effects of a button choice and shows the next card', async () => {
        mockDataProductsHttp();
        mockGetOutputPorts();
        const user = userEvent.setup();
        renderGame();

        await screen.findByText(/Sales Analytics asks/);
        await user.click(screen.getByText('Approve →'));

        expect(screen.getByText(/Customer Insights asks/)).toBeInTheDocument();
        expect(screen.getByText('35')).toBeInTheDocument();
    });

    it('supports keyboard arrows and pointer swipes', async () => {
        mockDataProductsHttp();
        mockGetOutputPorts();
        renderGame();

        await screen.findByText(/Sales Analytics asks/);
        fireEvent.keyDown(window, { key: 'ArrowLeft' });
        expect(screen.getByText(/Customer Insights asks/)).toBeInTheDocument();

        const card = screen.getByTestId('game-card');
        fireEvent.pointerDown(card, { clientX: 300 });
        fireEvent.pointerMove(card, { clientX: 100 });
        fireEvent.pointerUp(card);
        expect(screen.getByText(/Output Port op1 with Access Type Unrestricted/)).toBeInTheDocument();
    });

    it('ends the game when a meter hits an extreme and can restart', async () => {
        mockDataProductsHttp();
        mockGetOutputPorts();
        const user = userEvent.setup();
        renderGame();

        await screen.findByText(/Sales Analytics asks/);
        for (let i = 0; i < 12; i++) fireEvent.keyDown(window, { key: 'ArrowLeft' });

        expect(await screen.findByText('Game over')).toBeInTheDocument();
        await user.click(screen.getByText('Restart'));
        expect(screen.getByText(/Sales Analytics asks/)).toBeInTheDocument();
    });
});
