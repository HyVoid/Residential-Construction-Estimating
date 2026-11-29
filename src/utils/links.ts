const GUMROAD_BASE_URL = 'https://www.theseusworkshop.com/l/rxxzven';
export const GITHUB_REPO_URL = 'https://github.com/HyVoid/residential-boq-template';

export type GumroadUtmSlot =
  | 'demo_top_free'
  | 'demo_top_pro'
  | 'demo_mobile_banner'
  | 'demo_export_modal'
  | 'demo_export_modal_pro'
  | 'demo_pro_tab_quote'
  | 'demo_pro_tab_quote_free'
  | 'demo_pro_tab_co'
  | 'demo_pro_tab_co_free'
  | 'demo_footer_cta'
  | 'demo_footer_pro';

/**
 * Generates a dedicated Web Demo Gumroad URL isolated from GitHub README attribution.
 */
export function buildGumroadUrl(utmContent: GumroadUtmSlot): string {
  const params = new URLSearchParams({
    utm_source: 'github_pages',
    utm_medium: 'web_demo',
    utm_campaign: 'boq_launch',
    utm_content: utmContent,
  });
  return `${GUMROAD_BASE_URL}?${params.toString()}`;
}
