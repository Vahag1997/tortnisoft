// app/terms/page.js
// Terms of Use for Cloud AI: Chat & Deep Search (com.aicloudsolutions.cloud).
// Installed versions of the app open this exact URL, so keep /terms alive.
// Card Value Scanner has its own terms at /terms/cardscanner.

export const metadata = {
  title: 'Cloud AI Terms of Use - AI CLOUD SOLUTIONS',
  description: 'Terms of Use for the Cloud AI: Chat & Deep Search app by AI CLOUD SOLUTIONS.',
};

const EFFECTIVE_DATE = 'November 4, 2026';
const CONTACT_EMAIL = 'cloudaisolutions008@gmail.com';

function Section({ title, children }) {
  return (
    <section>
      <h2 className="text-xl font-semibold mt-8 mb-2">{title}</h2>
      {children}
    </section>
  );
}

const linkClass = 'text-blue-600 underline';

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <p className="mb-6 rounded-lg bg-gray-100 px-4 py-3 text-sm">
          Using Card Value Scanner? Its terms are{' '}
          <a href="/terms/cardscanner" className={linkClass}>here</a>.
        </p>

        <h1 className="text-3xl font-bold mb-2">Cloud AI Terms of Use</h1>
        <p className="mb-6 text-sm text-gray-600">Effective date: {EFFECTIVE_DATE}</p>

        <Section title="1. Who we are and what these terms cover">
          <p className="mb-4">
            These Terms of Use (&quot;Terms&quot;) are an agreement between you and AI CLOUD SOLUTIONS
            (&quot;we&quot;, &quot;us&quot;), the developer of the Cloud AI: Chat &amp; Deep Search mobile
            app (the &quot;App&quot;). They cover the App, its free features and its paid subscriptions.
            By using the App you accept these Terms. If you do not accept them, please do not use the App.
          </p>
        </Section>

        <Section title="2. Who can use the App">
          <p className="mb-4">
            You must be at least 13 years old, or older if the law of your country sets a higher minimum
            age for online services. If you are under 18, you need permission from a parent or guardian.
          </p>
        </Section>

        <Section title="3. What the App does">
          <p className="mb-4">
            The App is an AI assistant. It answers questions in chat, explains homework step by step,
            reads and summarizes documents and videos you choose, helps you edit and translate text, and
            can search the web for recent information. To do this, the content you send is processed by
            our servers and by third-party AI service providers.
          </p>
          <p className="mb-4">
            We may add, change or remove features, and we may change which AI models and providers power
            them. Some features are available only with a subscription. Free and paid use is subject to
            fair-use limits, such as a maximum number of messages per hour or per day, which protect the
            service for everyone.
          </p>
        </Section>

        <Section title="4. AI answers can be wrong">
          <p className="mb-4">
            Answers, summaries, translations and other results are generated automatically by AI. They can
            be inaccurate, incomplete or out of date, even when they sound confident. Check important
            information yourself before you rely on it.
          </p>
          <p className="mb-4">
            The App does not give professional advice. Do not use it as a replacement for a doctor, lawyer,
            financial adviser or other qualified professional. In an emergency, contact local emergency
            services.
          </p>
          <p className="mb-4">
            If you see a harmful or inappropriate answer, please report it with the Report option in the
            App or by email.
          </p>
        </Section>

        <Section title="5. Subscriptions, free trials and payments">
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>
              <strong>Billing through Google Play.</strong> Subscriptions are sold and charged through
              Google Play using the payment method in your Google account. The price, billing period and
              any free trial are shown in the App and on the Google Play payment screen before you buy.
              Prices may differ by country and may include taxes.
            </li>
            <li>
              <strong>Automatic renewal.</strong> A subscription renews automatically at the end of each
              billing period, at the then-current price, until you cancel it. If a price changes, Google
              Play will tell you before the new price applies, as its rules require.
            </li>
            <li>
              <strong>Free trials.</strong> If your plan includes a free trial, you are charged when the
              trial ends unless you cancel before then. A free trial is offered once per user.
            </li>
            <li>
              <strong>How to cancel.</strong> Open the Google Play Store, tap your profile picture, go to
              Payments &amp; subscriptions, then Subscriptions, choose Cloud AI and tap Cancel. Deleting
              the App does not cancel a subscription. After cancelling, you keep access until the end of
              the period you already paid for.
            </li>
            <li>
              <strong>Refunds.</strong> Purchases are processed by Google, so refund requests are handled
              under the Google Play refund policy. You can request a refund in Google Play, and you may also
              contact us at the email below so we can help. This does not limit any refund rights you have
              under the law of your country.
            </li>
            <li>
              <strong>Restoring purchases.</strong> The App has no user accounts. If you change or reset
              your phone, use Restore purchases in the App&apos;s Settings with the same Google account.
            </li>
          </ul>
        </Section>

        <Section title="6. Acceptable use">
          <p className="mb-2">You agree not to use the App to:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>break any law or help someone else break it;</li>
            <li>
              create malware, hack, attack or gain unauthorized access to systems or accounts, or plan
              other cyber abuse;
            </li>
            <li>
              create fake or forged documents, IDs, certificates, reviews or records, or carry out fraud,
              scams or impersonation;
            </li>
            <li>harass, threaten or harm others, or share someone&apos;s private information without permission;</li>
            <li>create sexual content involving minors, or any content that exploits or endangers children;</li>
            <li>get instructions for weapons, dangerous substances or other serious harm;</li>
            <li>upload content you do not have the right to use, or infringe others&apos; intellectual property;</li>
            <li>
              copy, reverse engineer, resell or overload the App or its servers, or access them through
              automated means other than the App.
            </li>
          </ul>
          <p className="mb-4">
            Our systems check requests automatically and may refuse some of them. If we find misuse, we may
            limit, suspend or permanently block access from the device involved, without notice. Our AI
            providers have their own usage rules, and serious misuse may be reported to them.
          </p>
        </Section>

        <Section title="7. Your content">
          <p className="mb-4">
            You keep all rights to the text, photos, files and links you send (&quot;your content&quot;)
            and, as far as the law allows, to the results the App creates for you. You give us permission
            to process your content only to run the App for you, including sending it to our AI service
            providers. You are responsible for having the right to use any content you send.
          </p>
          <p className="mb-4">
            Your chat history is stored on your device. How we and our providers handle information is
            explained in the{' '}
            <a href="/privacy/chatcloud" className={linkClass}>Cloud AI Privacy Policy</a>.
          </p>
        </Section>

        <Section title="8. Third-party services">
          <p className="mb-4">
            The App uses services from other companies, such as Google Play for payments, AI model
            providers, web search, and video platforms when you ask for a video summary. Their own terms
            apply to those services, and we are not responsible for content on websites or videos you open
            from the App.
          </p>
        </Section>

        <Section title="9. Our rights in the App">
          <p className="mb-4">
            We grant you a personal, non-exclusive, non-transferable, revocable license to use the App on
            your devices under these Terms. The App, its design, software, names and logos belong to AI
            CLOUD SOLUTIONS or its licensors. Other product names, such as the names of AI models, belong to
            their owners and are used only to describe features.
          </p>
        </Section>

        <Section title="10. Availability and changes">
          <p className="mb-4">
            We work to keep the App running, but it may sometimes be unavailable, slow or changed, for
            example during maintenance or when a provider has problems. We may stop offering the App or a
            feature. If we end a paid feature before your paid period ends, you may contact us for help with
            a refund for the unused time.
          </p>
        </Section>

        <Section title="11. Disclaimers and limitation of liability">
          <p className="mb-4">
            Apart from the commitments in these Terms, the App is provided &quot;as is&quot; and &quot;as
            available&quot;. To the fullest extent the law allows, we are not liable for indirect or
            consequential losses, or for decisions you make based on AI answers. Where the law allows us to
            limit our liability, our total liability to you is limited to the amount you paid us for the
            App in the 12 months before the claim.
          </p>
          <p className="mb-4">
            Nothing in these Terms limits liability that cannot be limited by law, such as liability for
            death or personal injury caused by negligence, or for fraud.
          </p>
        </Section>

        <Section title="12. Your consumer rights">
          <p className="mb-4">
            If you are a consumer, you keep all the rights that the consumer law of your country gives you,
            and nothing in these Terms takes them away. This includes, where it applies, your rights under
            the law of the European Union, the European Economic Area and the United Kingdom.
          </p>
          <p className="mb-4">
            When you start a subscription, the digital service begins immediately. Where the law gives you
            a right to withdraw from the purchase, you agree to the service starting immediately and
            understand that, to the extent the law allows, you lose that right once it has started. Any
            right to cancel or get a refund that you still have under your local law is not affected.
          </p>
        </Section>

        <Section title="13. Ending your use">
          <p className="mb-4">
            You can stop using the App at any time by uninstalling it and cancelling any subscription in
            Google Play. We may suspend or end your access if you break these Terms, as described in
            section 6.
          </p>
        </Section>

        <Section title="14. Changes to these Terms">
          <p className="mb-4">
            We may update these Terms, for example when we add features or when the law changes. We will
            post the new version on this page with a new effective date. If a change is important, we will
            also tell you in the App. If you keep using the App after a change takes effect, the new Terms
            apply. If you do not agree, stop using the App and cancel your subscription.
          </p>
        </Section>

        <Section title="15. Governing law and disputes">
          <p className="mb-4">
            These Terms are governed by the laws of the Republic of Armenia. If you are a consumer living in
            another country, you also keep the protection of the mandatory laws of that country, and you may
            bring a claim in the courts where you live. Please contact us first, so we can try to solve the
            problem quickly.
          </p>
        </Section>

        <Section title="16. Contact">
          <p className="mb-2">Questions, complaints or refund help:</p>
          <p className="mb-2">
            Email:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a>
          </p>
          <p className="mb-10">
            Contact form: <a href="/contact" className={linkClass}>aicloudsolutions.app/contact</a>
          </p>
        </Section>
      </div>
    </main>
  );
}
