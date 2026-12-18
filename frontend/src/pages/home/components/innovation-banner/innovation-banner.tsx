import { theme } from 'antd';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './innovation-banner.module.scss';

export function InnovationBanner() {
    const { t } = useTranslation();
    const { token } = theme.useToken();
    const id = useId();
    const gradientId = `${id}-gradient`;
    const pathId = `${id}-wave`;

    return (
        <div className={styles.banner}>
            <svg className={styles.svg} viewBox="0 0 600 120" role="img" aria-label={t('INNOVATION')}>
                <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#ff00cc" />
                        <stop offset="35%" stopColor="#ffe600" />
                        <stop offset="70%" stopColor="#00e5ff" />
                        <stop offset="100%" stopColor="#7a00ff" />
                    </linearGradient>
                    <path id={pathId} d="M 10 70 Q 85 20 160 70 T 310 70 T 460 70 T 590 70" fill="none" />
                </defs>
                <text
                    className={styles.text}
                    fill={`url(#${gradientId})`}
                    stroke={token.colorTextBase}
                    fontSize="64"
                    fontWeight="900"
                >
                    <textPath href={`#${pathId}`}>{t('INNOVATION')}</textPath>
                </text>
            </svg>
        </div>
    );
}
