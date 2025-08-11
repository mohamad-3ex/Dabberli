// Added based on conversation requirement
export type Locale = 'ar' | 'en'
export const messages: Record<Locale, Record<string, string>> = {
  ar: {
    exploreMarket: 'استكشف السوق',
    createRequest: 'أنشئ طلبًا'
  },
  en: {
    exploreMarket: 'Explore marketplace',
    createRequest: 'Create request'
  }
}