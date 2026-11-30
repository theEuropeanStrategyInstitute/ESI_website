/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface Window {
  dataLayer: unknown[];
  gtag: (...args: unknown[]) => void;
}

interface ImportMetaEnv {
  readonly PUBLIC_MEMBERSHIP_FORM_URL?: string;
}
