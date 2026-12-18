import { Alert, Button, Card, Flex, Progress, Result, Skeleton, Typography, theme } from 'antd';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetDataProductsQuery } from '@/store/api/services/generated/dataProductsApi.ts';
import { useGetOutputPortsQuery } from '@/store/api/services/generated/dataProductsOutputPortsApi.ts';
import {
    applyChoice,
    buildCards,
    buildGenericCards,
    Direction,
    findExtremeMeter,
    INITIAL_METERS,
    METER_MAX,
    Meter,
} from './game.logic.ts';

const SWIPE_THRESHOLD_PX = 80;

export function Game() {
    const { t } = useTranslation();
    const { token } = theme.useToken();
    const { data: dataProducts, isLoading: isLoadingDataProducts } = useGetDataProductsQuery(undefined);
    const { data: outputPorts, isLoading: isLoadingOutputPorts } = useGetOutputPortsQuery(undefined);
    const [meters, setMeters] = useState(INITIAL_METERS);
    const [cardIndex, setCardIndex] = useState(0);
    const [dragX, setDragX] = useState(0);
    const dragStart = useRef<number | null>(null);

    const portalCards = useMemo(
        () => buildCards(dataProducts?.data_products ?? [], outputPorts?.output_ports ?? [], t),
        [dataProducts, outputPorts, t],
    );
    const usesFallback = portalCards.length === 0;
    const cards = useMemo(() => (usesFallback ? buildGenericCards(t) : portalCards), [usesFallback, portalCards, t]);

    const meterLabels: Record<Meter, string> = {
        [Meter.Quality]: t('Quality'),
        [Meter.Adoption]: t('Adoption'),
        [Meter.Governance]: t('Governance'),
        [Meter.Budget]: t('Budget'),
    };

    const card = cards[cardIndex % cards.length];
    const extremeMeter = findExtremeMeter(meters);
    const isLoading = isLoadingDataProducts || isLoadingOutputPorts;

    const choose = useCallback(
        (direction: Direction) => {
            if (extremeMeter) return;
            const choice = direction === Direction.Left ? card.left : card.right;
            setMeters((current) => applyChoice(current, choice.effects));
            setCardIndex((index) => index + 1);
        },
        [card, extremeMeter],
    );

    const restart = () => {
        setMeters(INITIAL_METERS);
        setCardIndex(0);
    };

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'ArrowLeft') choose(Direction.Left);
            if (event.key === 'ArrowRight') choose(Direction.Right);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [choose]);

    const endDrag = () => {
        if (dragStart.current === null) return;
        dragStart.current = null;
        if (dragX <= -SWIPE_THRESHOLD_PX) choose(Direction.Left);
        if (dragX >= SWIPE_THRESHOLD_PX) choose(Direction.Right);
        setDragX(0);
    };

    if (isLoading) return <Skeleton active />;

    return (
        <Flex vertical gap="large" align="center">
            <Flex gap="large" wrap justify="center">
                {Object.values(Meter).map((meter) => (
                    <Flex vertical align="center" key={meter}>
                        <Typography.Text>{meterLabels[meter]}</Typography.Text>
                        <Progress
                            type="circle"
                            size={64}
                            percent={(meters[meter] / METER_MAX) * 100}
                            format={() => meters[meter]}
                        />
                    </Flex>
                ))}
            </Flex>
            {usesFallback && (
                <Alert
                    type="info"
                    showIcon
                    title={t('Your portal has little data yet, so you are playing with generic cards.')}
                />
            )}
            {extremeMeter ? (
                <Result
                    status="error"
                    title={t('Game over')}
                    subTitle={t('The {{meter}} meter hit an extreme.', { meter: meterLabels[extremeMeter] })}
                    extra={<Button onClick={restart}>{t('Restart')}</Button>}
                />
            ) : (
                <>
                    <Card
                        data-testid="game-card"
                        onPointerDown={(event) => {
                            dragStart.current = event.clientX;
                        }}
                        onPointerMove={(event) => {
                            if (dragStart.current !== null) setDragX(event.clientX - dragStart.current);
                        }}
                        onPointerUp={endDrag}
                        onPointerCancel={endDrag}
                        style={{
                            width: 360,
                            touchAction: 'none',
                            userSelect: 'none',
                            transform: `translateX(${dragX}px) rotate(${dragX / 20}deg)`,
                            background: token.colorBgContainer,
                        }}
                    >
                        <Typography.Paragraph>{card.text}</Typography.Paragraph>
                    </Card>
                    <Flex gap="medium">
                        <Button onClick={() => choose(Direction.Left)}>{`← ${card.left.label}`}</Button>
                        <Button type="primary" onClick={() => choose(Direction.Right)}>
                            {`${card.right.label} →`}
                        </Button>
                    </Flex>
                </>
            )}
        </Flex>
    );
}
