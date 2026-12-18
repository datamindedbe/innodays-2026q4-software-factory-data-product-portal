import { ConfigProvider } from 'antd';
import { type ReactNode, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { datamindedThemeConfig } from '@/theme/antd-theme.ts';
import { getLanguageSettings } from '@/utils/language.helper.ts';

export function LocalizedConfigProvider({ children }: { children: ReactNode }) {
    const { i18n } = useTranslation();
    const { code, direction, locale } = getLanguageSettings(i18n.language);

    useEffect(() => {
        document.documentElement.lang = code;
        document.documentElement.dir = direction;
    }, [code, direction]);

    return (
        <ConfigProvider theme={datamindedThemeConfig} direction={direction} locale={locale}>
            {children}
        </ConfigProvider>
    );
}
