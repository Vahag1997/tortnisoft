// app/terms/cardscanner/page.js
// Terms of Use for Card Value Scanner TCG Pokely (com.aicloudsolutions.cardscanner).

export const metadata = {
  title: 'Card Value Scanner Terms of Use - AI CLOUD SOLUTIONS',
  description: 'Terms of Use for the Card Value Scanner TCG Pokely app by AI CLOUD SOLUTIONS.',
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

export default function CardScannerTermsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Card Value Scanner Terms of Use</h1>
        <p className="mb-6 text-sm text-gray-600">Effective date: {EFFECTIVE_DATE}</p>

        <Section title="1. Who we are and what these terms cover">
          <p className="mb-4">
            These Terms of Use (&quot;Terms&quot;) are an agreement between you and AI CLOUD SOLUTIONS
            (&quot;we&quot;, &quot;us&quot;), the developer of the Card Value Scanner TCG Pokely mobile
            app (the &quot;App&quot;). By using the App you accept these Terms. If you do not accept them,
            please do not use the App.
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
            The App identifies trading cards from photos you take or choose and shows card details such as
            name, set, number, rarity and estimated market prices. You can keep a collection on your
            device. We may add, change or remove features at any time.
          </p>
        </Section>

        <Section title="4. Card recognition and prices are estimates">
          <p className="mb-4">
            Card recognition is automatic and can be wrong. Prices come from public and third-party market
            data, can be out of date and vary by condition, edition, language and seller. They are for
            information only and are not an offer to buy or sell, an appraisal or financial advice. Check
            prices yourself before you buy, sell or trade.
          </p>
        </Section>

        <Section title="5. Not affiliated with card publishers">
          <p className="mb-4">
            The App is an independent tool. It is not made, sponsored or endorsed by Nintendo, The Pokémon
            Company, Creatures, GAME FREAK or any other card publisher. Card names, images and other
            trademarks belong to their owners and are shown only to identify the cards.
          </p>
        </Section>

        <Section title="6. Paid features">
          <p className="mb-4">
            If the App offers paid features, they are sold and charged through Google Play. The price and
            any renewal terms are shown before you buy. Subscriptions renew automatically until you cancel
            them in the Google Play Store under Payments &amp; subscriptions. Refunds are handled under the
            Google Play refund policy, and you may also contact us for help. This does not limit any rights
            you have under the consumer law of your country.
          </p>
        </Section>

        <Section title="7. Acceptable use">
          <p className="mb-2">You agree not to:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>use the App to break any law, or to deceive buyers or sellers;</li>
            <li>upload images you do not have the right to use;</li>
            <li>
              copy, reverse engineer, resell or overload the App or its services, or collect data from them
              by automated means.
            </li>
          </ul>
          <p className="mb-4">
            We may limit or block access if we find misuse.
          </p>
        </Section>

        <Section title="8. Privacy">
          <p className="mb-4">
            Photos you scan are used only to identify cards. Your collection is stored on your device. Details
            are in the{' '}
            <a href="/privacy" className={linkClass}>Card Value Scanner Privacy Policy</a>.
          </p>
        </Section>

        <Section title="9. Our rights in the App">
          <p className="mb-4">
            We grant you a personal, non-exclusive, non-transferable, revocable license to use the App on
            your devices under these Terms. The App, its design and software belong to AI CLOUD SOLUTIONS or
            its licensors.
          </p>
        </Section>

        <Section title="10. Disclaimers and limitation of liability">
          <p className="mb-4">
            Apart from the commitments in these Terms, the App is provided &quot;as is&quot; and &quot;as
            available&quot;. To the fullest extent the law allows, we are not liable for indirect or
            consequential losses, or for trading or buying decisions you make based on the App. Where the law
            allows us to limit our liability, our total liability to you is limited to the amount you paid us
            for the App in the 12 months before the claim. Nothing in these Terms limits liability that
            cannot be limited by law.
          </p>
        </Section>

        <Section title="11. Your consumer rights">
          <p className="mb-4">
            If you are a consumer, you keep all the rights that the consumer law of your country gives you,
            including, where it applies, the law of the European Union, the European Economic Area and the
            United Kingdom. Nothing in these Terms takes those rights away.
          </p>
        </Section>

        <Section title="12. Changes to these Terms">
          <p className="mb-4">
            We may update these Terms. We will post the new version on this page with a new effective date.
            If you keep using the App after a change takes effect, the new Terms apply.
          </p>
        </Section>

        <Section title="13. Governing law and disputes">
          <p className="mb-4">
            These Terms are governed by the laws of the Republic of Armenia. If you are a consumer living in
            another country, you also keep the protection of the mandatory laws of that country, and you may
            bring a claim in the courts where you live. Please contact us first, so we can try to solve the
            problem quickly.
          </p>
        </Section>

        <Section title="14. Contact">
          <p className="mb-10">
            Email:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a>
          </p>
        </Section>
      </div>
    </main>
  );
}
