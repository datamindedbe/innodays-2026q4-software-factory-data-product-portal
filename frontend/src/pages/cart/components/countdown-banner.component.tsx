import { ClockCircleOutlined } from '@ant-design/icons';
import { Alert, Flex, Typography, theme } from 'antd';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const COUNTDOWN_SECONDS = 5 * 60;

function formatTime(totalSeconds: number) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function CountdownBanner() {
    const { t } = useTranslation();
    const { token } = theme.useToken();
    const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);
    const finished = secondsLeft === 0;

    useEffect(() => {
        if (finished) {
            return;
        }
        const interval = setInterval(() => setSecondsLeft((seconds) => seconds - 1), 1000);
        return () => clearInterval(interval);
    }, [finished]);

    return (
        <Alert
            type="warning"
            icon={<ClockCircleOutlined />}
            showIcon
            title={
                <Flex justify="space-between" align="center" gap="medium">
                    <Typography.Text strong>{t('Better act fast!')}</Typography.Text>
                    {finished ? (
                        <Typography.Text style={{ fontSize: token.fontSizeLG }}>🎉🥳🎊</Typography.Text>
                    ) : (
                        <Flex align="center" gap="small">
                            <Typography.Text type="secondary">{t('Time remaining')}</Typography.Text>
                            <Typography.Text strong style={{ fontSize: token.fontSizeLG }}>
                                {formatTime(secondsLeft)}
                            </Typography.Text>
                        </Flex>
                    )}
                </Flex>
            }
        />
    );
}
