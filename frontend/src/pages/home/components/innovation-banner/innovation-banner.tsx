import { theme } from 'antd';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './innovation-banner.module.scss';

const RAINBOW_STOPS = [
    { offset: '0%', color: '#ff00cc' },
    { offset: '35%', color: '#ffe600' },
    { offset: '70%', color: '#00e5ff' },
    { offset: '100%', color: '#7a00ff' },
];

const CHRISTMAS_STOPS = [
    { offset: '0%', color: 'var(--ant-red-6)' },
    { offset: '33%', color: 'var(--ant-green-6)' },
    { offset: '66%', color: 'var(--ant-gold-5)' },
    { offset: '100%', color: 'var(--ant-color-white)' },
];

export function InnovationBanner({ christmas = false }: { christmas?: boolean }) {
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
                        {(christmas ? CHRISTMAS_STOPS : RAINBOW_STOPS).map((stop) => (
                            <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
                        ))}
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
