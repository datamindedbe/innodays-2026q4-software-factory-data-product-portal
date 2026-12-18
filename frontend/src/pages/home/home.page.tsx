import { Col, Row, Typography } from 'antd';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useBreadcrumbs } from '@/components/layout/navbar/breadcrumbs/breadcrumb.context.tsx';
import { HomeNotifications } from '@/pages/home/components/home-notifications/home-notifications.tsx';
import { InnovationBanner } from '@/pages/home/components/innovation-banner/innovation-banner.tsx';
import { Mascot } from '@/pages/home/components/mascot/mascot.tsx';
import { QuickActions } from '@/pages/home/components/quick-actions/quick-actions.tsx';
import { selectCurrentUser } from '@/store/api/services/auth-slice.ts';
import { pickHomeBackground } from '@/theme/home-background.ts';
import styles from './home.module.scss';

const homeBackground = pickHomeBackground();

export function Home() {
    const { t } = useTranslation();
    const currentUser = useSelector(selectCurrentUser);
    const { setBreadcrumbs } = useBreadcrumbs();
    useEffect(() => {
        //Home is set in the breadcrumb provider itself, but we need to set it to an empty list otherwise we keep the old breadcrumb
        setBreadcrumbs([]);
    }, [setBreadcrumbs]);
    if (!currentUser) return null;

    return (
        <div className={styles.container} style={{ backgroundColor: homeBackground }}>
            <HomeNotifications />
            <InnovationBanner />
            <Typography.Title level={3}>{t('🎄 Merry Christmas and happy data sharing!')}</Typography.Title>
            <Mascot />
            <Row gutter={[48, 48]}>
                <Col span={24}>
                    <QuickActions />
                </Col>
            </Row>
        </div>
    );
}
