import { UserOutlined } from '@ant-design/icons';
import { Avatar, Card, Flex, Typography, theme } from 'antd';
import { useTranslation } from 'react-i18next';

const { Title, Text } = Typography;

export function WantedPoster() {
    const { t } = useTranslation();
    const { token } = theme.useToken();

    return (
        <Card style={{ maxWidth: 400, borderStyle: 'dashed', borderColor: token.colorWarning }}>
            <Flex vertical align="center" gap="small">
                <Title level={2} style={{ margin: 0, color: token.colorWarning }}>
                    {t('WANTED')}
                </Title>
                <Avatar size={96} shape="square" icon={<UserOutlined />} />
                <Title level={4} style={{ margin: 0 }}>
                    {t('Raghid Bsat')}
                </Title>
                <Text type="secondary">{t('Wanted for excellent data products')}</Text>
                <Text strong>{t('Reward: eternal gratitude and a virtual high five')}</Text>
            </Flex>
        </Card>
    );
}
