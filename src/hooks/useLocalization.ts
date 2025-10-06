import { useTranslation } from 'react-i18next';
import { formatDate, formatTime, formatNumber, isRTL, getTextDirection } from '../utils/formatters';

export const useLocalization = () => {
  const { t, i18n } = useTranslation();
  
  const currentLocale = i18n.language;
  const isCurrentRTL = isRTL(currentLocale);
  const textDirection = getTextDirection(currentLocale);
  
  const formatLocalizedDate = (date: string | Date, formatString?: string) => {
    return formatDate(date, currentLocale, formatString);
  };
  
  const formatLocalizedTime = (time: string) => {
    return formatTime(time, currentLocale);
  };
  
  const formatLocalizedNumber = (number: number) => {
    return formatNumber(number, currentLocale);
  };
  
  // Pluralization helper
  const tPlural = (key: string, count: number, options?: any) => {
    return t(key, { count, ...options });
  };
  
  // Context-aware translation
  const tContext = (key: string, context: string, options?: any) => {
    return t(`${key}_${context}`, options) || t(key, options);
  };
  
  return {
    t,
    i18n,
    currentLocale,
    isCurrentRTL,
    textDirection,
    formatLocalizedDate,
    formatLocalizedTime,
    formatLocalizedNumber,
    tPlural,
    tContext,
    changeLanguage: i18n.changeLanguage
  };
};