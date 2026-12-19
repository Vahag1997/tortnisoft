// Shared by the pay page and the "Manage subscription" page.
//
// Both pages are opened from the Cloud AI app with a short-lived signed token
// after "#t=" in the link. The token says which order or subscription the page
// is about. The page never knows the device or the card: it only passes the
// token to our server, and the server decides everything.
(function () {
  var config = window.CLOUD_AI || {};

  // Takes the token out of the address bar (so it does not stay in the browser
  // history) and keeps it for this tab only, so a reload still works.
  function takeToken(key) {
    var match = /[#&]t=([^&]+)/.exec(window.location.hash || '');
    if (match) {
      try {
        window.sessionStorage.setItem(key, match[1]);
      } catch (error) {}
      try {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (error) {}
      return match[1];
    }
    try {
      return window.sessionStorage.getItem(key) || '';
    } catch (error) {
      return '';
    }
  }

  // One request to our server. Never throws: { ok, status, data, code }.
  function call(path, body) {
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = setTimeout(function () {
      if (controller) controller.abort();
    }, 20000);
    return fetch(config.apiBase + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {}),
      signal: controller ? controller.signal : undefined,
    })
      .then(function (response) {
        return response
          .json()
          .catch(function () {
            return null;
          })
          .then(function (data) {
            return {
              ok: response.ok,
              status: response.status,
              data: data,
              code: (data && data.error && data.error.code) || '',
            };
          });
      })
      .catch(function () {
        return { ok: false, status: 0, data: null, code: 'network' };
      })
      .finally(function () {
        clearTimeout(timer);
      });
  }

  // "2026-11-27T10:00:00Z" -> "27 ноября 2026 г."
  function formatDate(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
    } catch (error) {
      return date.toLocaleDateString();
    }
  }

  var PLANS = {
    weekly: { name: 'Cloud AI Pro, недельный', term: '7 дней' },
    monthly: { name: 'Cloud AI Pro, месячный', term: '30 дней' },
    yearly: { name: 'Cloud AI Pro, годовой', term: '1 год' },
  };

  // Russian plural of "монета": 1 монета, 2 монеты, 5 монет.
  function coinWord(n) {
    var last = n % 10, lastTwo = n % 100;
    if (last === 1 && lastTwo !== 11) return 'монета';
    if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return 'монеты';
    return 'монет';
  }

  function plan(id) {
    // A Create studio coin pack: "coins_60" = 60 coins.
    var coins = /^coins_(\d{1,5})$/.exec(String(id || ''));
    if (coins) {
      var n = Number(coins[1]);
      return { name: n + ' ' + coinWord(n) + ' для студии Cloud AI', coins: n };
    }
    return PLANS[id] || PLANS.weekly;
  }

  // Shows one block of the page ([data-state="..."]) and hides the others.
  function show(root, state) {
    var blocks = root.querySelectorAll('[data-state]');
    for (var i = 0; i < blocks.length; i += 1) {
      blocks[i].hidden = blocks[i].getAttribute('data-state') !== state;
    }
    var heading = root.querySelector('[data-state="' + state + '"] h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  // The app may open a new link in a tab that already shows this page. The
  // browser then only changes the part after "#", so the page starts again
  // with the new token.
  window.addEventListener('hashchange', function () {
    if (/[#&]t=/.test(window.location.hash || '')) window.location.reload();
  });

  window.CloudBilling = { takeToken: takeToken, call: call, formatDate: formatDate, plan: plan, show: show };
})();
