import posthog from 'posthog-js';

const DEFAULT_POSTHOG_KEY = 'phc_xkjooaxL2jt7yRgm774v22Hz7nWSKMMGIvMogvgRWNW';
const DEFAULT_POSTHOG_HOST = 'https://us.i.posthog.com';

let initialized = false;

export function initPostHog() {
  if (initialized || typeof window === 'undefined') return posthog;

  const apiKey = import.meta.env.VITE_PUBLIC_POSTHOG_KEY || DEFAULT_POSTHOG_KEY;
  const apiHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST || DEFAULT_POSTHOG_HOST;

  if (!apiKey) return posthog;

  posthog.init(apiKey, {
    api_host: apiHost,
    person_profiles: 'identified_only',
    capture_pageview: false,
    capture_pageleave: true,
    autocapture: true,
  });

  initialized = true;
  return posthog;
}

export { posthog };
