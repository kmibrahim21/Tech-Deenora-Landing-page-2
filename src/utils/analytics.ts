declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type DeenoraGaEvent = 'demo_click' | 'whatsapp_click' | 'call_click';

export const GA_MEASUREMENT_ID = 'G-3MZZBDRNKT';

export function initGA4(): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
}

export function trackPageView(path: string): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.gtag?.('config', GA_MEASUREMENT_ID, {
    page_path: path,
  });
}

export function trackOutboundClick(
  eventName: DeenoraGaEvent,
  params?: {
    label?: string;
    location?: string;
    url?: string;
  }
): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.gtag?.('event', eventName, {
    event_category: 'outbound_cta',
    event_label: params?.label ?? eventName,
    cta_location: params?.location ?? 'unknown',
    link_url: params?.url ?? '',
  });
}
