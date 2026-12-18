import { FullscreenExitOutlined, FullscreenOutlined } from '@ant-design/icons';
import { Button, Card, Flex, Tag, Typography, theme } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { detectDisplayCapabilities } from './display-capabilities.ts';

const { Title, Paragraph } = Typography;

const CONTRAST_LEVELS = Array.from({ length: 16 }, (_, i) => (i / 15) * 100);
const NEAR_BLACK_STEPS = [0, 2, 4, 6, 8, 10];
const NEAR_WHITE_STEPS = [90, 92, 94, 96, 98, 100];
const COLOR_BARS = ['#ff0000', '#00ff00', '#0000ff', '#00ffff', '#ff00ff', '#ffff00', '#000000', '#ffffff'];
const GRADIENTS = ['#ffffff', '#ff0000', '#00ff00', '#0000ff'];

const gray = (percent: number) => `hsl(0 0% ${percent}%)`;

function Patch({ color, testId }: { color: string; testId?: string }) {
    return <div data-testid={testId} style={{ flex: 1, height: 96, background: color }} />;
}

export function MonitorTest() {
    const { t } = useTranslation();
    const { token } = theme.useToken();
    const patternsRef = useRef<HTMLDivElement>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const fullscreenAvailable = document.fullscreenEnabled === true;
    const { hdr, wideGamut } = detectDisplayCapabilities((query) => window.matchMedia(query));

    useEffect(() => {
        const onChange = () => setIsFullscreen(document.fullscreenElement === patternsRef.current);
        document.addEventListener('fullscreenchange', onChange);
        return () => document.removeEventListener('fullscreenchange', onChange);
    }, []);

    const toggleFullscreen = () => {
        if (document.fullscreenElement) {
            void document.exitFullscreen();
        } else {
            void patternsRef.current?.requestFullscreen();
        }
    };

    const yesNo = (value: boolean) => (value ? t('Supported') : t('Not reported'));

    return (
        <Flex vertical gap="large">
            <Flex justify="space-between" align="center">
                <Title level={3} style={{ margin: 0 }}>
                    {t('Monitor Test')}
                </Title>
                {fullscreenAvailable && (
                    <Button
                        icon={isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
                        onClick={toggleFullscreen}
                    >
                        {isFullscreen ? t('Exit fullscreen') : t('Enter fullscreen')}
                    </Button>
                )}
            </Flex>
            <div ref={patternsRef} style={{ background: token.colorBgContainer, overflow: 'auto' }}>
                <Flex vertical gap="large">
                    <Card title={t('Brightness')}>
                        <Paragraph>
                            {t(
                                'Every near-black step should be distinguishable from its neighbours, and so should every near-white step.',
                            )}
                        </Paragraph>
                        <Flex>
                            {NEAR_BLACK_STEPS.map((p) => (
                                <Patch key={p} color={gray(p)} />
                            ))}
                        </Flex>
                        <Flex style={{ marginTop: token.marginSM }}>
                            {NEAR_WHITE_STEPS.map((p) => (
                                <Patch key={p} color={gray(p)} />
                            ))}
                        </Flex>
                    </Card>
                    <Card title={t('Contrast')}>
                        <Paragraph>
                            {t('You should be able to tell all 16 gray steps apart, from black to white.')}
                        </Paragraph>
                        <Flex>
                            {CONTRAST_LEVELS.map((p) => (
                                <Patch key={p} testId="contrast-step" color={gray(p)} />
                            ))}
                        </Flex>
                    </Card>
                    <Card title={t('Colour')}>
                        <Paragraph>
                            {t(
                                'Red, green, blue, cyan, magenta, yellow, black and white should look pure and clearly separated.',
                            )}
                        </Paragraph>
                        <Flex>
                            {COLOR_BARS.map((c) => (
                                <Patch key={c} testId="color-bar" color={c} />
                            ))}
                        </Flex>
                    </Card>
                    <Card title={t('Gradient banding')}>
                        <Paragraph>{t('Each gradient should look smooth, without visible bands or steps.')}</Paragraph>
                        <Flex vertical gap="small">
                            {GRADIENTS.map((c) => (
                                <Patch key={c} color={`linear-gradient(to right, #000000, ${c})`} />
                            ))}
                        </Flex>
                    </Card>
                    <Card title={t('HDR')}>
                        <Paragraph>
                            {t(
                                'The browser can only report what it detects. The bright patch should look noticeably brighter than the white patch next to it on an HDR display.',
                            )}
                        </Paragraph>
                        <Flex vertical gap="small">
                            <span>
                                {t('High dynamic range')}: <Tag color={hdr ? 'success' : 'default'}>{yesNo(hdr)}</Tag>
                            </span>
                            <span>
                                {t('Wide colour gamut (P3)')}:{' '}
                                <Tag color={wideGamut ? 'success' : 'default'}>{yesNo(wideGamut)}</Tag>
                            </span>
                        </Flex>
                        <Flex style={{ marginTop: token.marginSM }}>
                            <Patch color="#ffffff" />
                            <Patch color="color(rec2100-pq 0.75 0.75 0.75)" />
                        </Flex>
                    </Card>
                </Flex>
            </div>
        </Flex>
    );
}
