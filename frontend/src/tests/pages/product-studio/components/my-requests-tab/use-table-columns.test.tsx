import { Table } from 'antd';
import { describe, expect, it } from 'vitest';
import { useTableColumns } from '@/pages/product-studio/components/my-requests-tab/use-table-columns.tsx';
import { getRequestPath, transformToTableRow } from '@/pages/product-studio/components/requests/request-utils.ts';
import type { User } from '@/store/api/services/generated/usersApi.ts';
import { renderWithProviders, screen } from '@/tests/test-utils.tsx';
import type { Request } from '@/types/request-types/request-types.tsx';

const makeUser = (n: number): User => ({
    id: `user-${n}`,
    email: `user${n}@example.com`,
    external_id: `ext-${n}`,
    first_name: `First${n}`,
    last_name: `Last${n}`,
    has_seen_tour: true,
});

const requester = makeUser(0);

const inputPortRequest = (approvers: User[], decision = 'pending') =>
    ({
        request_type: 'InputPort',
        id: 'r-1',
        decision,
        requested_by: requester,
        requested_on: '2024-03-15T10:00:00Z',
        input_port: {
            output_port_id: 'op-1',
            output_port: { id: 'op-1', name: 'Sales', data_product_id: 'dp-1' },
            consuming_abstract_data_product: { name: 'Marketing' },
        },
        approvers,
    }) as unknown as Request;

const technicalAssetRequest = () =>
    ({
        request_type: 'TechnicalAssetOutputPort',
        id: 'r-2',
        status: 'pending',
        requested_by: requester,
        requested_on: '2024-03-15T10:00:00Z',
        output_port_id: 'op-2',
        output_port: { id: 'op-2', name: 'Orders', data_product_id: 'dp-2' },
        technical_asset: { name: 'Orders table' },
        approvers: [makeUser(1)],
    }) as unknown as Request;

const roleRequest = () =>
    ({
        request_type: 'DataProductRoleAssignment',
        id: 'r-3',
        decision: 'pending',
        requested_by: requester,
        requested_on: '2024-03-15T10:00:00Z',
        data_product_id: 'dp-3',
        data_product: { id: 'dp-3', name: 'Finance' },
        identity: requester,
        role: { name: 'Owner' },
        approvers: [],
    }) as unknown as Request;

function Harness({ requests }: { requests: Request[] }) {
    const columns = useTableColumns();
    return <Table columns={columns} dataSource={requests.map(transformToTableRow)} pagination={false} />;
}

describe('My requests table', () => {
    it('shows every approver of a pending request', () => {
        renderWithProviders(<Harness requests={[inputPortRequest([makeUser(1), makeUser(2)])]} />, { routerProps: {} });

        expect(screen.getByText('Decides')).toBeInTheDocument();
        expect(screen.getByText('user1@example.com')).toBeInTheDocument();
        expect(screen.getByText('user2@example.com')).toBeInTheDocument();
    });

    it('shows the first approvers and a count when there are many', () => {
        const approvers = [1, 2, 3, 4, 5].map(makeUser);
        renderWithProviders(<Harness requests={[inputPortRequest(approvers)]} />, { routerProps: {} });

        expect(screen.getByText('user3@example.com')).toBeInTheDocument();
        expect(screen.queryByText('user4@example.com')).not.toBeInTheDocument();
        expect(screen.getByText('+2 more')).toBeInTheDocument();
    });

    it('shows no approvers for a decided request', () => {
        renderWithProviders(<Harness requests={[inputPortRequest([], 'approved')]} />, { routerProps: {} });

        expect(screen.queryByText(/@example.com/)).not.toBeInTheDocument();
    });

    it('links an Input Port request to its Output Port', () => {
        renderWithProviders(<Harness requests={[inputPortRequest([])]} />, { routerProps: {} });

        expect(screen.getByRole('link', { name: /Marketing requests read access to Sales/ })).toHaveAttribute(
            'href',
            expect.stringContaining('/studio/dp-1/output-port/op-1'),
        );
    });

    it('links a Technical Asset request to its Output Port', () => {
        renderWithProviders(<Harness requests={[technicalAssetRequest()]} />, { routerProps: {} });

        expect(screen.getByRole('link', { name: /Orders table requests/ })).toHaveAttribute(
            'href',
            expect.stringContaining('/studio/dp-2/output-port/op-2'),
        );
    });

    it('links a Data Product role request to its Data Product', () => {
        const request = roleRequest();
        renderWithProviders(<Harness requests={[request]} />, { routerProps: {} });

        expect(getRequestPath(request)).toContain('dp-3');
        expect(screen.getByRole('link', { name: /Finance/ })).toHaveAttribute(
            'href',
            expect.stringContaining('/studio/dp-3'),
        );
    });
});
