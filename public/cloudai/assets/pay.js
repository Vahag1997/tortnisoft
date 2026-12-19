// The pay page. The app opens it with a token for one order. The page shows
// the plan and the price the SERVER has for that order, asks for an email,
// then asks the server for the payment page and goes there. Pressing the button
// accepts the terms (the line under it says so), so there is no checkbox. An
// older copy of the page that still has one keeps working.
// With cards switched on at the server the page has a second button, "pay by
// card", with the card price (FreeKassa adds its card fee on top). СБП stays
// the main button: it costs the buyer nothing extra.
// The price cannot be changed from this page. The plan can: a buyer who went
// to the home page and pressed a plan there comes back with "?plan=yearly",
// and the server gives the same phone an order for that plan.
(function () {
  var billing = window.CloudBilling;
  var root = document.getElementById('pay');
  var token = billing.takeToken('cloudai.pay.token');
  var wanted = (/[?&]plan=(weekly|monthly|yearly)(?:&|$)/.exec(window.location.search || '') || [])[1] || '';

  var form = document.getElementById('pay-form');
  var email = document.getElementById('email');
  var consent = document.getElementById('consent');
  var button = document.getElementById('pay-button');
  var cardButton = document.getElementById('card-button');
  var emailError = document.getElementById('email-error');
  var consentError = document.getElementById('consent-error');
  var payError = document.getElementById('pay-error');
  // The words of each button sit in [data-label]; the payment logos beside
  // them stay untouched.
  var label = function (el) {
    return el ? el.querySelector('[data-label]') || el : null;
  };
  var buttonText = label(button).textContent;
  var cardText = cardButton ? label(cardButton).textContent : '';

  var EMAIL = /^[^\s@<>"']{1,64}@[^\s@<>"']{1,180}\.[^\s@<>"']{2,24}$/;

  // The email typed last time is kept in this browser, so a buyer who comes
  // back only has to press the button.
  var EMAIL_KEY = 'cloudai.pay.email';
  function savedEmail() {
    try {
      var value = window.localStorage.getItem(EMAIL_KEY) || '';
      return EMAIL.test(value) ? value : '';
    } catch (error) {
      return '';
    }
  }
  function keepEmail(value) {
    try {
      window.localStorage.setItem(EMAIL_KEY, value);
    } catch (error) {}
  }

  // The plan picked on the home page, asked for once. Whatever the answer,
  // the page then shows the order it has.
  function pickPlan() {
    var plan = wanted;
    wanted = '';
    try {
      window.history.replaceState(null, '', window.location.pathname);
    } catch (error) {}
    return billing.call('/web/plan', { token: token, plan: plan }).then(function (result) {
      if (result.ok && result.data && result.data.token) {
        token = result.data.token;
        try {
          window.sessionStorage.setItem('cloudai.pay.token', token);
        } catch (error) {}
      }
    });
  }

  function load() {
    if (!token) return billing.show(root, 'expired');
    billing.show(root, 'loading');
    if (wanted) return pickPlan().then(load);
    billing.call('/web/order', { token: token }).then(function (result) {
      if (result.ok && result.data) {
        var plan = billing.plan(result.data.plan);
        if (plan.coins) {
          document.getElementById('paid-title').textContent = 'Монеты уже оплачены';
          document.getElementById('paid-lead').textContent = 'Вернитесь в приложение: монеты появятся сами.';
        }
        if (result.data.status === 'paid') return billing.show(root, 'paid');
        if (result.data.status === 'closed') return billing.show(root, 'expired');
        document.getElementById('plan-name').textContent = plan.name;
        document.getElementById('plan-price').textContent = result.data.priceString || '';
        document.getElementById('plan-note').textContent = plan.coins
          ? 'Разовый платёж. Монеты придут в приложение сразу после оплаты и не сгорают.'
          : 'Разовый платёж за ' + plan.term + ', без автосписаний.';
        showCard(result.data.card);
        billing.show(root, 'ready');
        if (!email.value) email.value = savedEmail();
        // An empty field gets the cursor at once; a filled one is left alone,
        // so the keyboard does not cover the button.
        if (!email.value) {
          try {
            email.focus({ preventScroll: true });
          } catch (error) {}
        }
        return;
      }
      if (result.status === 401 || result.code === 'link_expired') return billing.show(root, 'expired');
      billing.show(root, 'error');
    });
  }

  // Cards are offered only when the server says so and gives their price.
  function showCard(card) {
    if (!cardButton) return;
    var on = Boolean(card && card.priceString);
    cardButton.style.display = on ? '' : 'none';
    if (!on) return;
    buttonText = 'Оплатить по СБП';
    label(button).textContent = buttonText;
    cardText = 'Картой · ' + card.priceString;
    label(cardButton).textContent = cardText;
    var way = document.getElementById('pay-way');
    if (way) way.textContent = 'Оплата через СБП или банковской картой';
    var next = document.getElementById('next-title');
    if (next) next.textContent = 'Если платите по СБП';
  }

  function busy(on, method) {
    button.disabled = on;
    if (cardButton) cardButton.disabled = on;
    label(button).textContent = on && method !== 'card' ? 'Переходим к оплате…' : buttonText;
    if (cardButton) label(cardButton).textContent = on && method === 'card' ? 'Переходим к оплате…' : cardText;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    pay('sbp');
  });
  if (cardButton) {
    cardButton.addEventListener('click', function () {
      pay('card');
    });
  }

  function pay(method) {
    emailError.textContent = '';
    if (consentError) consentError.textContent = '';
    payError.textContent = '';
    email.removeAttribute('aria-invalid');

    var value = email.value.trim();
    if (!EMAIL.test(value)) {
      emailError.textContent = 'Введите адрес электронной почты, например name@example.ru';
      email.setAttribute('aria-invalid', 'true');
      email.focus();
      return;
    }
    if (consent && !consent.checked) {
      consentError.textContent = 'Чтобы продолжить, отметьте согласие.';
      consent.focus();
      return;
    }

    keepEmail(value);
    busy(true, method);
    billing.call('/web/pay', { token: token, email: value, method: method }).then(function (result) {
      var url = result.data && result.data.url;
      // Switching from СБП to card makes a new order: its token is kept, so
      // the page, if opened again, shows that order.
      if (result.ok && result.data && result.data.token) {
        token = result.data.token;
        try {
          window.sessionStorage.setItem('cloudai.pay.token', token);
        } catch (error) {}
      }
      // Only a secure (https) link from our server is followed. The local
      // preview on this computer has no https, so there the pretend payment
      // page of the same preview is allowed too.
      var local = /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
      var safe =
        typeof url === 'string' &&
        (/^https:\/\//i.test(url) || (local && url.indexOf(window.location.origin + '/') === 0));
      if (result.ok && safe) {
        window.location.assign(url);
        return;
      }
      busy(false);
      if (result.ok && result.data && result.data.paid) return billing.show(root, 'paid');
      if (result.code === 'already_subscribed') return billing.show(root, 'paid');
      if (result.status === 401 || result.code === 'link_expired' || result.code === 'order_closed') {
        return billing.show(root, 'expired');
      }
      if (result.code === 'email_required') {
        emailError.textContent = 'Введите адрес электронной почты, например name@example.ru';
        email.setAttribute('aria-invalid', 'true');
        return;
      }
      payError.textContent =
        result.code === 'busy' || result.code === 'too_many_requests'
          ? 'Слишком много попыток. Подождите минуту и нажмите ещё раз.'
          : result.code === 'network'
            ? 'Нет связи с сервером. Проверьте интернет и нажмите ещё раз.'
            : 'Платёжный сервис сейчас недоступен. Попробуйте ещё раз чуть позже.';
    });
  }

  // A fixed mistake stops being shown at once.
  email.addEventListener('input', function () {
    emailError.textContent = '';
    email.removeAttribute('aria-invalid');
  });
  if (consent) {
    consent.addEventListener('change', function () {
      consentError.textContent = '';
    });
  }

  // Puts the cursor after the name. An email field refuses this in most
  // browsers, so for that one moment the field is a plain text field.
  function putCursor(at) {
    try {
      email.setSelectionRange(at, at);
    } catch (error) {
      try {
        email.type = 'text';
        email.setSelectionRange(at, at);
      } catch (error2) {}
      email.type = 'email';
    }
  }

  // The mail buttons: "ivan" + "@mail.ru" = "ivan@mail.ru". A mail service
  // typed before is replaced. With an empty field the cursor goes before "@".
  var chips = document.getElementById('email-chips');
  if (chips) {
    chips.addEventListener('click', function (event) {
      var chip = event.target && event.target.closest ? event.target.closest('[data-domain]') : null;
      if (!chip) return;
      var name = email.value.trim().split('@')[0];
      email.value = name + '@' + chip.getAttribute('data-domain');
      emailError.textContent = '';
      email.removeAttribute('aria-invalid');
      try {
        email.focus({ preventScroll: true });
        putCursor(name.length);
      } catch (error) {}
    });
  }

  document.getElementById('pay-retry').addEventListener('click', load);
  load();
})();
