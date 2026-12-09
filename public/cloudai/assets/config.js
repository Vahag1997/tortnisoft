// The few values of the website that may change. Everything else is plain HTML.
window.CLOUD_AI = {
  // Ruble prices of the plans, shown on the home page.
  // Write whole numbers, for example  weekly: 349, monthly: 799, yearly: 2990
  // They must be the same prices the server charges (function secrets
  // RU_BILLING_WEEKLY_RUB, RU_BILLING_MONTHLY_RUB and RU_BILLING_YEARLY_RUB).
  // Month 799 and year 4999 chosen by the owner on 4 December 2026. If a
  // price is set to null the page says "Цена в приложении".
  prices: { weekly: 299, monthly: 799, yearly: 4999 },

  // Our payment server (the ru-billing function).
  apiBase: 'https://lkpmzvrveyocaodaixss.supabase.co/functions/v1/ru-billing',
};
