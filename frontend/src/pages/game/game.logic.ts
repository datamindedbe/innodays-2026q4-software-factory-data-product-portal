import type { TFunction } from 'i18next';
import type { GetDataProductsResponseItem } from '@/store/api/services/generated/dataProductsApi.ts';
import type { GetOutputPortsResponseItem } from '@/store/api/services/generated/dataProductsOutputPortsApi.ts';

export enum Meter {
    Quality = 'quality',
    Adoption = 'adoption',
    Governance = 'governance',
    Budget = 'budget',
}

export type Meters = Record<Meter, number>;
export type Effects = Partial<Record<Meter, number>>;

export type Choice = { label: string; effects: Effects };
export type GameCard = { id: string; text: string; left: Choice; right: Choice };

export enum Direction {
    Left = 'left',
    Right = 'right',
}

export const METER_MIN = 0;
export const METER_MAX = 100;
export const INITIAL_METERS: Meters = {
    [Meter.Quality]: 50,
    [Meter.Adoption]: 50,
    [Meter.Governance]: 50,
    [Meter.Budget]: 50,
};

export const applyChoice = (meters: Meters, effects: Effects): Meters => {
    const next = { ...meters };
    for (const meter of Object.values(Meter)) {
        next[meter] = Math.min(METER_MAX, Math.max(METER_MIN, meters[meter] + (effects[meter] ?? 0)));
    }
    return next;
};

export const findExtremeMeter = (meters: Meters): Meter | undefined =>
    Object.values(Meter).find((meter) => meters[meter] <= METER_MIN || meters[meter] >= METER_MAX);

export const buildGenericCards = (t: TFunction): GameCard[] => [
    {
        id: 'generic-1',
        text: t('A team wants to publish a new Data Product without a review. Let them?'),
        left: { label: t('Require a review'), effects: { governance: 15, adoption: -10 } },
        right: { label: t('Let them'), effects: { governance: -15, adoption: 10 } },
    },
    {
        id: 'generic-2',
        text: t('Consumers complain about stale data in an Output Port. Fund a fix?'),
        left: { label: t('Ignore it'), effects: { quality: -15, budget: 10 } },
        right: { label: t('Fund the fix'), effects: { quality: 15, budget: -10 } },
    },
    {
        id: 'generic-3',
        text: t('A domain asks for extra budget to onboard more consumers. Approve?'),
        left: { label: t('Decline'), effects: { adoption: -10, budget: 10 } },
        right: { label: t('Approve'), effects: { adoption: 15, budget: -15 } },
    },
];

export const buildCards = (
    dataProducts: GetDataProductsResponseItem[],
    outputPorts: GetOutputPortsResponseItem[],
    t: TFunction,
): GameCard[] => {
    const dataProductCards = dataProducts.map(
        (dataProduct): GameCard => ({
            id: `data-product-${dataProduct.id}`,
            text: t('The Data Product {{name}} asks for budget to add more Technical Assets. Approve?', {
                name: dataProduct.name,
            }),
            left: { label: t('Decline'), effects: { budget: 10, adoption: -10 } },
            right: { label: t('Approve'), effects: { budget: -15, adoption: 10, quality: 5 } },
        }),
    );
    const outputPortCards = outputPorts.flatMap((outputPort): GameCard[] => [
        {
            id: `output-port-access-${outputPort.id}`,
            text: t('Consumers request access to the Output Port {{name}} with Access Type {{accessType}}. Grant it?', {
                name: outputPort.name,
                accessType: outputPort.access_type.name,
            }),
            left: { label: t('Reject'), effects: { governance: 10, adoption: -10 } },
            right: { label: t('Grant'), effects: { governance: -10, adoption: 15 } },
        },
        {
            id: `output-port-quality-${outputPort.id}`,
            text: t('The Output Port {{name}} of {{dataProduct}} shows quality issues. Pause it for fixes?', {
                name: outputPort.name,
                dataProduct: outputPort.data_product_name,
            }),
            left: { label: t('Keep it running'), effects: { quality: -15, adoption: 5 } },
            right: { label: t('Pause it'), effects: { quality: 15, adoption: -10, budget: -5 } },
        },
    ]);
    return [...dataProductCards, ...outputPortCards];
};
