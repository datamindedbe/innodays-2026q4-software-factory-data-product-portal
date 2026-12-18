import { theme } from 'antd';
import { useTranslation } from 'react-i18next';
import MascotImage from '@/assets/branding/mascot.svg?react';
import PaperclipImage from '@/assets/branding/paperclip.svg?react';
import styles from './mascot.module.scss';

export function Mascot({ christmas = false }: { christmas?: boolean }) {
    const { t } = useTranslation();
    const { token } = theme.useToken();

    return (
        <div className={styles.mascot} style={{ color: token.colorPrimary }}>
            <div className={styles.hopper}>
                {christmas && (
                    <svg
                        data-testid="santa-hat"
                        className={styles.hat}
                        viewBox="0 0 100 70"
                        role="img"
                        aria-label={t('Santa hat')}
                    >
                        <path d="M10 60 Q20 5 75 10 Q60 25 90 60 Z" fill="var(--ant-red-6)" />
                        <rect x="5" y="52" width="90" height="14" rx="7" fill="var(--ant-color-white)" />
                        <circle cx="76" cy="10" r="9" fill="var(--ant-color-white)" />
                    </svg>
                )}
                <MascotImage role="img" aria-label={t('Dataminded mascot jumping around')} />
            </div>
            <div className={styles.clip}>
                <PaperclipImage role="img" aria-label={t('Paperclip companion bouncing around')} />
            </div>
        </div>
    );
}
