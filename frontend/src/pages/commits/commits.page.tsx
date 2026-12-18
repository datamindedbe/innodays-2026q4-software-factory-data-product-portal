import { BranchesOutlined } from '@ant-design/icons';
import { Table, type TableColumnsType } from 'antd';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { EmptyState, emptyStateQueryProps, hasFailed } from '@/components/empty-state/empty-state.component.tsx';
import { useBreadcrumbs } from '@/components/layout/navbar/breadcrumbs/breadcrumb.context.tsx';
import { type CommitAuthor, useGetCommitAuthorsQuery } from '@/store/api/services/generated/commitsApi.ts';

export function CommitsPage() {
    const { t } = useTranslation();
    const { setBreadcrumbs } = useBreadcrumbs();
    useEffect(() => {
        setBreadcrumbs([
            {
                title: (
                    <>
                        <BranchesOutlined /> {t('Commits')}
                    </>
                ),
            },
        ]);
    }, [setBreadcrumbs, t]);

    const query = useGetCommitAuthorsQuery();
    const { currentData, isFetching } = query;

    const columns: TableColumnsType<CommitAuthor> = [
        { title: t('Author'), dataIndex: 'author', key: 'author' },
        { title: t('Commits'), dataIndex: 'commits', key: 'commits', align: 'right' },
    ];

    if (hasFailed(query)) {
        return (
            <EmptyState
                icon={<BranchesOutlined />}
                title={t('No commits found')}
                subject={t('commits')}
                {...emptyStateQueryProps(query)}
            />
        );
    }

    return (
        <Table
            rowKey="author"
            columns={columns}
            dataSource={currentData?.authors}
            loading={isFetching}
            pagination={false}
            locale={{ emptyText: <EmptyState icon={<BranchesOutlined />} title={t('No commits found')} /> }}
        />
    );
}
