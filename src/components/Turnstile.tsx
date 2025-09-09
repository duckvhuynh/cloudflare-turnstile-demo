import React, { useEffect, useRef, useState } from 'react';
import { TurnstileOptions, TurnstileTheme, TurnstileSize, TurnstileAppearance } from '../types/turnstile';

export interface TurnstileProps {
  siteKey: string;
  onVerify?: (token: string) => void;
  onExpire?: () => void;
  onError?: () => void;
  onLoad?: () => void;
  theme?: TurnstileTheme;
  size?: TurnstileSize;
  appearance?: TurnstileAppearance;
  retry?: 'auto' | 'never';
  retryInterval?: number;
  refreshExpired?: 'auto' | 'manual' | 'never';
  className?: string;
  tabIndex?: number;
}

export const Turnstile: React.FC<TurnstileProps> = ({
  siteKey,
  onVerify,
  onExpire,
  onError,
  onLoad,
  theme = 'auto',
  size = 'normal',
  appearance = 'always',
  retry = 'auto',
  retryInterval,
  refreshExpired = 'auto',
  className,
  tabIndex,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [widgetId, setWidgetId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Check if Turnstile script is loaded
  const checkTurnstileLoaded = (): Promise<void> => {
    return new Promise((resolve) => {
      if (window.turnstile) {
        resolve();
        return;
      }
      
      const checkInterval = setInterval(() => {
        if (window.turnstile) {
          clearInterval(checkInterval);
          resolve();
        }
      }, 100);
    });
  };

  useEffect(() => {
    const initializeTurnstile = async () => {
      if (!ref.current || isLoaded) return;

      try {
        await checkTurnstileLoaded();
        
        const options: TurnstileOptions = {
          sitekey: siteKey,
          callback: (token: string) => {
            onVerify?.(token);
          },
          'expired-callback': () => {
            onExpire?.();
          },
          'error-callback': () => {
            onError?.();
          },
          theme,
          size,
          appearance,
          retry,
          'refresh-expired': refreshExpired,
        };

        if (retryInterval !== undefined) {
          options['retry-interval'] = retryInterval;
        }

        if (tabIndex !== undefined) {
          options.tabindex = tabIndex;
        }

        const id = window.turnstile!.render(ref.current, options);
        setWidgetId(id);
        setIsLoaded(true);
        onLoad?.();
      } catch (error) {
        console.error('Failed to initialize Turnstile:', error);
        onError?.();
      }
    };

    initializeTurnstile();

    return () => {
      if (widgetId && window.turnstile) {
        try {
          window.turnstile.remove(widgetId);
        } catch (error) {
          console.error('Failed to remove Turnstile widget:', error);
        }
      }
    };
  }, [
    siteKey,
    theme,
    size,
    appearance,
    retry,
    retryInterval,
    refreshExpired,
    tabIndex,
    onVerify,
    onExpire,
    onError,
    onLoad,
    isLoaded,
    widgetId,
  ]);

  // Reset method
  const reset = () => {
    if (widgetId && window.turnstile) {
      window.turnstile.reset(widgetId);
    }
  };

  // Get response method
  const getResponse = (): string | undefined => {
    if (widgetId && window.turnstile) {
      return window.turnstile.getResponse(widgetId);
    }
    return undefined;
  };

  // Check if expired
  const isExpired = (): boolean => {
    if (widgetId && window.turnstile) {
      return window.turnstile.isExpired(widgetId);
    }
    return false;
  };

  // Expose methods via ref
  React.useImperativeHandle(ref, () => ({
    reset,
    getResponse,
    isExpired,
  }));

  return (
    <div 
      ref={ref} 
      className={className}
      style={{ minHeight: size === 'compact' ? '70px' : '100px' }}
    />
  );
};

export default Turnstile;
