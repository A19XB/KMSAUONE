import { format, parseISO } from 'date-fns';
import { enUS, ar, fr } from 'date-fns/locale';

// Locale mapping for date-fns
const localeMap = {
  en: enUS,
  ar: ar,
  fr: fr
};

// Date formatting utilities
export const formatDate = (date: string | Date, locale: string = 'en', formatString: string = 'PPP'): string => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    const localeObj = localeMap[locale as keyof typeof localeMap] || enUS;
    
    return format(dateObj, formatString, { locale: localeObj });
  } catch (error) {
    console.error('Date formatting error:', error);
    return typeof date === 'string' ? date : date.toLocaleDateString();
  }
};

export const formatTime = (time: string, locale: string = 'en'): string => {
  try {
    // Handle time strings like "09:00 AM"
    const [timePart, period] = time.split(' ');
    const [hours, minutes] = timePart.split(':').map(Number);
    
    const date = new Date();
    let hour24 = hours;
    
    if (period === 'PM' && hours !== 12) {
      hour24 += 12;
    } else if (period === 'AM' && hours === 12) {
      hour24 = 0;
    }
    
    date.setHours(hour24, minutes, 0, 0);
    
    const localeObj = localeMap[locale as keyof typeof localeMap] || enUS;
    return format(date, 'p', { locale: localeObj });
  } catch (error) {
    console.error('Time formatting error:', error);
    return time;
  }
};

// Number formatting utilities
export const formatNumber = (number: number, locale: string = 'en'): string => {
  try {
    return new Intl.NumberFormat(locale).format(number);
  } catch (error) {
    console.error('Number formatting error:', error);
    return number.toString();
  }
};

export const formatCurrency = (amount: number, currency: string = 'USD', locale: string = 'en'): string => {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency
    }).format(amount);
  } catch (error) {
    console.error('Currency formatting error:', error);
    return `${currency} ${amount}`;
  }
};

// RTL language detection
export const isRTL = (locale: string): boolean => {
  const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
  return rtlLanguages.includes(locale);
};

// Text direction utility
export const getTextDirection = (locale: string): 'ltr' | 'rtl' => {
  return isRTL(locale) ? 'rtl' : 'ltr';
};