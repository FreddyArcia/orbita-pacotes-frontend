import { useState, useEffect } from 'react';

function useSecureUrl(url: string) {
  const [secureUrl, setSecureUrl] = useState('');

  useEffect(() => {
    function ensureHttps(url: string) {
      if (!url) return '';
      return url.replace(/^http:/, 'https:');
    }

    const updatedUrl = ensureHttps(url);
    setSecureUrl(updatedUrl);
  }, [url]);

  return secureUrl;
}

export default useSecureUrl;
