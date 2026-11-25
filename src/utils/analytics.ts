declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type DeenoraGaEvent = 'demo_click' | 'whatsapp_click' | 'call_click';

export const GA_MEASUREMENT_ID = (
  import.meta.env.VITE_GA_MEASUREMENT_ID ?? ''
).trim();

let gaInitialized = false;

export function initGA4(): void {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID || gaInitialized) {
    return;
  }

  gaInitialized = true;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }

  const existingScript = document.querySelector<HTMLScriptElement>(
    `script[data-ga-id="${GA_MEASUREMENT_ID}"]`
  );

  if (!existingScript) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      GA_MEASUREMENT_ID
    )}`;
    script.dataset.gaId = GA_MEASUREMENT_ID;
    document.head.appendChild(script);
  }

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: window.location.pathname,
  });
}

export function trackPageView(path: string): void {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('config', GA_MEASUREMENT_ID, {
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
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', eventName, {
    event_category: 'outbound_cta',
    event_label: params?.label ?? eventName,
    cta_location: params?.location ?? 'unknown',
    link_url: params?.url ?? '',
  });
}
