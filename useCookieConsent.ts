import { useState, useCallback, useEffect } from 'react';

const COOKIE_KEY = 'kiar-cookie-consent';

export function useCookieConsent() {
  const [accepted, setAccepted] = useState(true); // Default hidden until checked

  useEffect(() => {
    const stored = localStorage.getItem(COOKIE_KEY);
    setAccepted(stored === 'true');
  }, []);

  const accept = useCallback(() => {
    localStorage.setItem(COOKIE_KEY, 'true');
    setAccepted(true);
  }, []);

  const dismiss = useCallback(() => {
    localStorage.setItem(COOKIE_KEY, 'true');
    setAccepted(true);
  }, []);

  return { accepted, accept, dismiss, showBanner: !accepted };
}
