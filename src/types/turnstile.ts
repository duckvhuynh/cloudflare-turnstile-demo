// Cloudflare Turnstile TypeScript definitions

export interface TurnstileOptions {
  sitekey: string;
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
  'before-interactive-callback'?: () => void;
  'after-interactive-callback'?: () => void;
  'unsupported-callback'?: () => void;
  'timeout-callback'?: () => void;
  theme?: 'light' | 'dark' | 'auto';
  language?: string;
  tabindex?: number;
  size?: 'normal' | 'compact';
  retry?: 'auto' | 'never';
  'retry-interval'?: number;
  'refresh-expired'?: 'auto' | 'manual' | 'never';
  appearance?: 'always' | 'execute' | 'interaction-only';
  execution?: 'render' | 'execute';
}

export interface TurnstileInstance {
  reset: (id?: string) => void;
  remove: (id?: string) => void;
  render: (container: string | Element, options: TurnstileOptions) => string;
  getResponse: (id?: string) => string | undefined;
  isExpired: (id?: string) => boolean;
}

declare global {
  interface Window {
    turnstile?: TurnstileInstance;
  }
}

export type TurnstileTheme = 'light' | 'dark' | 'auto';
export type TurnstileSize = 'normal' | 'compact';
export type TurnstileAppearance = 'always' | 'execute' | 'interaction-only';
