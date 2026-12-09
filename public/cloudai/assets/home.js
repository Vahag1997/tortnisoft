// Home page: prices from config.js, the tab panels and the changing word in
// the headline. Without scripts the page still shows everything.
(function () {
  // ------------------------------------------------------------- prices
  // Without a price the page keeps the words "Цена в приложении".
  var prices = (window.CLOUD_AI && window.CLOUD_AI.prices) || {};

  // 2990 -> "2 990 ₽" (no-break spaces, so the price never wraps).
  function rubles(value) {
    var whole = String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return whole + ' ₽';
  }

  ['weekly', 'monthly', 'yearly'].forEach(function (plan) {
    var value = Number(prices[plan]);
    if (!(value > 0)) return;
    var price = document.querySelector('[data-price="' + plan + '"]');
    var per = document.querySelector('[data-per="' + plan + '"]');
    if (price) price.textContent = rubles(value);
    if (per) per.hidden = false;
  });

  // ------------------------------------------------- buying from here
  // Someone who came from the pay page (the app opened it for them) still has
  // that page's token in this tab. For them every plan gets a button that goes
  // back to the pay page with that plan picked. Other visitors cannot pay here
  // (the payment starts in the app), so for them nothing changes.
  var payToken = '';
  try {
    payToken = window.sessionStorage.getItem('cloudai.pay.token') || '';
  } catch (error) {}
  if (payToken) {
    Array.prototype.forEach.call(document.querySelectorAll('.plan'), function (card) {
      var price = card.querySelector('[data-price]');
      var plan = price && price.getAttribute('data-price');
      if (!plan || !(Number(prices[plan]) > 0)) return;
      var button = document.createElement('a');
      button.className = 'btn btn-primary btn-block';
      button.style.marginTop = '14px';
      // The full file name: the second copy of the site does not open "pay/".
      button.href = 'pay/index.html?plan=' + plan;
      button.textContent = 'Выбрать';
      card.appendChild(button);
    });
  }

  // --------------------------------------------------------------- tabs
  Array.prototype.forEach.call(document.querySelectorAll('[data-tabs]'), function (group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));

    function choose(tab, focus) {
      tabs.forEach(function (other) {
        var on = other === tab;
        var panel = document.getElementById(other.getAttribute('aria-controls'));
        other.classList.toggle('is-active', on);
        other.setAttribute('aria-selected', on ? 'true' : 'false');
        other.tabIndex = on ? 0 : -1;
        if (panel) panel.classList.toggle('is-active', on);
      });
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.tabIndex = tab.classList.contains('is-active') ? 0 : -1;
      tab.addEventListener('click', function () {
        choose(tab, false);
      });
      // Left and right arrows move between the tabs, as people expect.
      tab.addEventListener('keydown', function (event) {
        var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        choose(tabs[(index + step + tabs.length) % tabs.length], true);
      });
    });
  });

  // ------------------------------------------------- the changing word
  var rotator = document.querySelector('.rotator');
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (rotator && !still) {
    var words = (rotator.getAttribute('data-words') || '').split('|').filter(Boolean);
    var at = 0;
    if (words.length > 1) {
      window.setInterval(function () {
        if (document.hidden) return;
        rotator.classList.add('is-out');
        window.setTimeout(function () {
          at = (at + 1) % words.length;
          rotator.textContent = words[at];
          rotator.classList.remove('is-out');
        }, 230);
      }, 2400);
    }
  }
})();
