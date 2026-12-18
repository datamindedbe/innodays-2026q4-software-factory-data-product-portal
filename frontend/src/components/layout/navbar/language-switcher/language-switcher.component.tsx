import { GlobalOutlined } from '@ant-design/icons';
import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import { LANGUAGES, type Language, storeLanguage, toI18nLanguage, toLanguage } from '@/utils/language.helper.ts';

export function LanguageSwitcher() {
    const { t, i18n } = useTranslation();

    const handleChange = (language: Language) => {
        storeLanguage(language);
        void i18n.changeLanguage(toI18nLanguage(language));
    };

    return (
        <Select
            aria-label={t('Language')}
            value={toLanguage(i18n.language)}
            onChange={handleChange}
            suffixIcon={<GlobalOutlined />}
            variant="borderless"
            popupMatchSelectWidth={false}
            options={LANGUAGES.map(({ code, label }) => ({ value: code, label }))}
        />
    );
}
