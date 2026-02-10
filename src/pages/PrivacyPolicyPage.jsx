import { Link } from 'react-router-dom';

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-coffee-800 to-coffee-950 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-cream-300 hover:text-cream-100 transition mb-6"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream-50">
            Privacy Policy
          </h1>
          <p className="text-cream-300 mt-4">Last updated: January 2026</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 space-y-8">

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              1. Information We Collect
            </h2>
            <p className="text-coffee-700 leading-relaxed mb-4">
              At Cupino Central Cafe, we collect information you provide directly to us, such as when you:
            </p>
            <ul className="list-disc list-inside text-coffee-700 space-y-2 ml-4">
              <li>Create an account or place an order</li>
              <li>Subscribe to our newsletter</li>
              <li>Contact us through our website</li>
              <li>Participate in surveys or promotions</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              2. How We Use Your Information
            </h2>
            <p className="text-coffee-700 leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-coffee-700 space-y-2 ml-4">
              <li>Process and fulfill your orders</li>
              <li>Send you order confirmations and updates</li>
              <li>Respond to your comments and questions</li>
              <li>Improve our services and customer experience</li>
              <li>Send promotional communications (with your consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              3. Information Sharing
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              We do not sell, trade, or otherwise transfer your personal information to third parties.
              This does not include trusted third parties who assist us in operating our website,
              conducting our business, or servicing you, as long as those parties agree to keep this
              information confidential.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              4. Data Security
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              We implement appropriate security measures to protect your personal information against
              unauthorized access, alteration, disclosure, or destruction. However, no method of
              transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              5. Cookies
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              Our website uses cookies to enhance your browsing experience. Cookies are small files
              that a site transfers to your computer's hard drive through your web browser. You can
              choose to disable cookies through your browser settings, but this may affect your
              ability to use certain features of our website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              6. Your Rights
            </h2>
            <p className="text-coffee-700 leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-coffee-700 space-y-2 ml-4">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt-out of marketing communications</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              7. Contact Us
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <div className="mt-4 p-4 bg-cream-50 rounded-xl">
              <p className="text-coffee-700">
                <strong>Email:</strong> hello@cupino.com.au<br />
                <strong>Address:</strong> 312 Elizabeth St, Surry Hills, NSW 2010
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
