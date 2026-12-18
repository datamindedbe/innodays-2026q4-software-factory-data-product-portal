import { theme } from 'antd';
import { useTranslation } from 'react-i18next';
import MascotImage from '@/assets/branding/mascot.svg?react';
import styles from './mascot.module.scss';

export function Mascot() {
    const { t } = useTranslation();
    const { token } = theme.useToken();

    return (
        <div className={styles.mascot} style={{ color: token.colorPrimary }}>
            <div className={styles.hopper}>
                <MascotImage role="img" aria-label={t('Dataminded mascot jumping around')} />
            </div>
        </div>
    );
}
