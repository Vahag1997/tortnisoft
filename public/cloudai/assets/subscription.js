// "Manage subscription". The app opens this page with a token that works for
// 30 minutes. The page shows the plan as the server knows it. A plan is one
// payment for one period: nothing renews, so there is nothing to cancel. The
// stop / resume buttons only appear for a plan the server says renews.
(function () {
  var billing = window.CloudBilling;
  var root = document.getElementById('subscription');
  var token = billing.takeToken('cloudai.subscription.token');

  var note = document.getElementById('sub-note');
  var cancelButton = document.getElementById('cancel');
  var resumeButton = document.getElementById('resume');
  var confirmBox = document.getElementById('confirm');
  var confirmText = document.getElementById('confirm-text');
  var paidUntil = '';

  function render(subscription, message) {
    var plan = billing.plan(subscription.plan);
    paidUntil = billing.formatDate(subscription.paidUntil);
    document.getElementById('sub-name').textContent = plan.name;
    document.getElementById('sub-price').textContent = subscription.priceString || '';
    document.getElementById('sub-period').textContent = plan.term;

    var state = 'Активна';
    var dateLabel = 'Следующее списание';
    var text = '';
    if (!subscription.autoRenew && subscription.canResume !== true) {
      // One payment for one period (the normal case).
      dateLabel = 'Pro действует до';
      text = 'Оплата разовая, автоматических списаний нет. Когда срок закончится, Pro отключится сам. Оплатить новый срок можно в приложении.';
    } else if (subscription.status === 'canceled' || !subscription.autoRenew) {
      state = 'Продление отменено';
      dateLabel = 'Pro действует до';
      text = 'Новых списаний не будет.';
    } else if (subscription.status === 'past_due') {
      state = 'Не удалось списать оплату';
      dateLabel = 'Оплачено до';
      text = 'Мы повторим списание в ближайшие дни. Проверьте, что на карте достаточно средств.';
    }
    document.getElementById('sub-state').textContent = state;
    document.getElementById('sub-date-label').textContent = dateLabel;
    document.getElementById('sub-date').textContent = paidUntil;

    note.classList.remove('is-error');
    note.textContent = message || text;
    confirmBox.hidden = true;
    cancelButton.hidden = !subscription.autoRenew;
    resumeButton.hidden = !(subscription.canResume === true);
    billing.show(root, 'ready');
  }

  function failed(result) {
    if (result.status === 401 || result.code === 'link_expired') return billing.show(root, 'expired');
    if (result.status === 404 || result.code === 'no_subscription') return billing.show(root, 'none');
    return false;
  }

  function load() {
    if (!token) return billing.show(root, 'expired');
    billing.show(root, 'loading');
    billing.call('/portal/status', { token: token }).then(function (result) {
      if (result.ok && result.data && result.data.subscription) return render(result.data.subscription);
      if (failed(result) === false) billing.show(root, 'error');
    });
  }

  function change(path, button, doneMessage) {
    var label = button.textContent;
    button.disabled = true;
    button.textContent = 'Подождите…';
    billing.call(path, { token: token }).then(function (result) {
      button.disabled = false;
      button.textContent = label;
      if (result.ok && result.data && result.data.subscription) {
        var changed = result.data.result === 'canceled' || result.data.result === 'resumed';
        return render(result.data.subscription, changed ? doneMessage() : '');
      }
      if (failed(result) === false) {
        confirmBox.hidden = true;
        note.classList.add('is-error');
        note.textContent = 'Не получилось сохранить. Проверьте интернет и попробуйте ещё раз.';
      }
    });
  }

  cancelButton.addEventListener('click', function () {
    // The date already ends with "г.", so it closes the sentence itself.
    confirmText.textContent = 'Новых списаний не будет. Pro останется до ' + paidUntil;
    confirmBox.hidden = false;
    cancelButton.hidden = true;
    note.textContent = '';
    document.getElementById('confirm-keep').focus();
  });

  document.getElementById('confirm-keep').addEventListener('click', function () {
    confirmBox.hidden = true;
    cancelButton.hidden = false;
    cancelButton.focus();
  });

  document.getElementById('confirm-cancel').addEventListener('click', function () {
    change('/portal/cancel', this, function () {
      return 'Продление отменено. Pro останется до ' + paidUntil;
    });
  });

  resumeButton.addEventListener('click', function () {
    change('/portal/resume', this, function () {
      return 'Продление снова включено.';
    });
  });

  document.getElementById('sub-retry').addEventListener('click', load);
  load();
})();
