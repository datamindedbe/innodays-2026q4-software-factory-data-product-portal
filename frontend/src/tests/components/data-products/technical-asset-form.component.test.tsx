import { HttpResponse, http } from 'msw';
import { describe, expect, it, vi } from 'vitest';
import { TechnicalAssetForm } from '@/components/data-products/technical-asset-form/technical-asset-form.component.tsx';
import { mockAccessModesHttp } from '@/tests/mocks/configurationAccessModes.ts';
import { mockGetPlatformConfigs } from '@/tests/mocks/configurationPlatforms.ts';
import { mockDataProductHttp } from '@/tests/mocks/dataProducts.ts';
import { mockGetPlatformTiles, mockGetPlugins } from '@/tests/mocks/plugins.ts';
import { server } from '@/tests/mocks/server.ts';
import { mockGetTags } from '@/tests/mocks/tags.ts';
import { mockUsers } from '@/tests/mocks/users.ts';
import { renderWithProviders, screen, waitFor } from '@/tests/test-utils.tsx';

function mockCustomMappingEnabled(enabled: boolean) {
    server.use(
        http.get('*/api/v2/configuration/platforms/custom_technical_mapping/enabled', () =>
            HttpResponse.json({ enabled }),
        ),
    );
}

function renderForm() {
    mockDataProductHttp('dp-1');
    mockGetPlugins();
    mockGetPlatformTiles();
    mockGetPlatformConfigs();
    mockGetTags();
    mockAccessModesHttp();
    return renderWithProviders(
        <TechnicalAssetForm mode="create" dataProductId="dp-1" onCreated={vi.fn()} onCancel={vi.fn()} />,
        { routerProps: { initialEntries: ['/'] }, currentUser: mockUsers[0] },
    );
}

describe('TechnicalAssetForm technical mapping selector', () => {
    it('shows the selector when Custom is enabled', async () => {
        mockCustomMappingEnabled(true);
        renderForm();

        expect(await screen.findByText('Technical Mapping')).toBeVisible();
        expect(screen.getByText('Default')).toBeInTheDocument();
    });

    it('hides the selector when Custom is disabled', async () => {
        mockCustomMappingEnabled(false);
        renderForm();

        await screen.findByText('Technical Asset Type');
        await waitFor(() => expect(screen.queryByText('Technical Mapping')).not.toBeInTheDocument());
    });
});
