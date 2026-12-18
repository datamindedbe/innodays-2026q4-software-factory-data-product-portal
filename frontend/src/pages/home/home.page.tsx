import { Col, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useBreadcrumbs } from '@/components/layout/navbar/breadcrumbs/breadcrumb.context.tsx';
import { HomeNotifications } from '@/pages/home/components/home-notifications/home-notifications.tsx';
import { InnovationBanner } from '@/pages/home/components/innovation-banner/innovation-banner.tsx';
import { Mascot } from '@/pages/home/components/mascot/mascot.tsx';
import { QuickActions } from '@/pages/home/components/quick-actions/quick-actions.tsx';
import { Snowfall } from '@/pages/home/components/snowfall/snowfall.tsx';
import { selectCurrentUser } from '@/store/api/services/auth-slice.ts';
import { isChristmasSeason } from '@/theme/christmas.ts';
import { pickHomeBackground } from '@/theme/home-background.ts';
import styles from './home.module.scss';

export function Home() {
    const [christmas] = useState(() => isChristmasSeason());
    const [homeBackground] = useState(() => pickHomeBackground());
    const currentUser = useSelector(selectCurrentUser);
    const { setBreadcrumbs } = useBreadcrumbs();
    useEffect(() => {
        //Home is set in the breadcrumb provider itself, but we need to set it to an empty list otherwise we keep the old breadcrumb
        setBreadcrumbs([]);
    }, [setBreadcrumbs]);
    if (!currentUser) return null;

    return (
        <div className={styles.container} style={{ backgroundColor: homeBackground }}>
            {christmas && <Snowfall />}
            <HomeNotifications />
            <InnovationBanner christmas={christmas} />
            <Mascot christmas={christmas} />
            <Row gutter={[48, 48]}>
                <Col span={24}>
                    <QuickActions />
                </Col>
            </Row>
        </div>
    );
}
