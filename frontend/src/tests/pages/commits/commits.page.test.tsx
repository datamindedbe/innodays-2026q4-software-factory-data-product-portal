import { HttpResponse, http } from 'msw';
import { describe, expect, it } from 'vitest';
import { CommitsPage } from '@/pages/commits/commits.page.tsx';
import type { GetCommitAuthorsResponse } from '@/store/api/services/generated/commitsApi.ts';
import { server } from '@/tests/mocks/server.ts';
import { renderWithProviders, screen } from '@/tests/test-utils.tsx';

const endpoint = '*/api/v2/commits/authors';

describe('CommitsPage', () => {
    it('shows the commit count per author', async () => {
        server.use(
            http.get(endpoint, () =>
                HttpResponse.json<GetCommitAuthorsResponse>({
                    authors: [
                        { author: 'Alice', commits: 12 },
                        { author: 'Bob', commits: 3 },
                    ],
                }),
            ),
        );
        renderWithProviders(<CommitsPage />);

        expect(await screen.findByText('Alice')).toBeInTheDocument();
        expect(screen.getByText('12')).toBeInTheDocument();
        expect(screen.getByText('Bob')).toBeInTheDocument();
        expect(screen.getByText('3')).toBeInTheDocument();
        expect(screen.getByText('Author')).toBeInTheDocument();
        expect(screen.getByText('Commits')).toBeInTheDocument();
    });

    it('shows an empty state when there are no commits', async () => {
        server.use(http.get(endpoint, () => HttpResponse.json<GetCommitAuthorsResponse>({ authors: [] })));
        renderWithProviders(<CommitsPage />);

        expect(await screen.findByText('No commits found')).toBeInTheDocument();
    });

    it('shows an error state when the commits cannot be loaded', async () => {
        server.use(http.get(endpoint, () => HttpResponse.json({ detail: 'not configured' }, { status: 400 })));
        renderWithProviders(<CommitsPage />);

        expect(await screen.findByText("Couldn't load commits")).toBeInTheDocument();
    });
});
