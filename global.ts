import { routing } from '@/i18n/routing';
import messages from '@/messages/en.json';

/**
 * next-intl 类型增强
 *
 * - Locale：语言代码在编译期受限，避免传入不支持的语言
 * - Messages：翻译键在编译期校验，拼错键名会直接报类型错误
 */
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
