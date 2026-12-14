export type AppRoute =
  | '/'
  | '/services'
  | '/pricing'
  | '/about-us'
  | '/faqs'
  | '/contact'
  | '/terms-and-conditions'
  | '/privacy-policy';

export const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'Overcomer Logistics Ltd | Professional Cleaning Across London',
  '/services': 'Services | Overcomer Logistics Ltd',
  '/pricing': 'Pricing & Instant Quote | Overcomer Logistics Ltd',
  '/about-us': 'About Us | Overcomer Logistics Ltd',
  '/faqs': 'FAQs | Overcomer Logistics Ltd',
  '/contact': 'Contact Us | Overcomer Logistics Ltd',
  '/terms-and-conditions': 'Terms & Conditions | Overcomer Logistics Ltd',
  '/privacy-policy': 'Privacy Policy | Overcomer Logistics Ltd',
};

export function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/' ||
    clean === '/services' ||
    clean === '/pricing' ||
    clean === '/about-us' ||
    clean === '/faqs' ||
    clean === '/contact' ||
    clean === '/terms-and-conditions' ||
    clean === '/privacy-policy'
  ) {
    return clean;
  }
  return '/';
}
