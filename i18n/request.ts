import { getRequestConfig } from 'next-intl/server';
import { cookies } from 'next/headers';

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  let locale = cookieStore.get('NEXT_LOCALE')?.value || 'fr';

  const supportedLocales = ['en', 'fr', 'ar'];
  if (!supportedLocales.includes(locale)) {
    locale = 'fr';
  }

  return {
    locale,
    messages: {
      common: (await import(`../locales/${locale}/common.json`)).default
    }
  };
});
