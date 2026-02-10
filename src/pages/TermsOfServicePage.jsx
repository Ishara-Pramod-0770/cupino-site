import { Link } from 'react-router-dom';

const TermsOfServicePage = () => {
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
            Terms of Service
          </h1>
          <p className="text-cream-300 mt-4">Last updated: January 2026</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 space-y-8">

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              By accessing and using the Cupino Central Cafe website and services, you accept and agree
              to be bound by the terms and provisions of this agreement. If you do not agree to these
              terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              2. Use of Service
            </h2>
            <p className="text-coffee-700 leading-relaxed mb-4">
              You agree to use our services only for lawful purposes and in accordance with these Terms.
              You agree not to:
            </p>
            <ul className="list-disc list-inside text-coffee-700 space-y-2 ml-4">
              <li>Use the service in any way that violates applicable laws or regulations</li>
              <li>Attempt to gain unauthorized access to any portion of the service</li>
              <li>Interfere with or disrupt the service or servers</li>
              <li>Use the service to transmit harmful or malicious content</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              3. Account Registration
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              To access certain features of our service, you may be required to create an account.
              You are responsible for maintaining the confidentiality of your account credentials
              and for all activities that occur under your account. You agree to notify us immediately
              of any unauthorized use of your account.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              4. Orders and Payments
            </h2>
            <p className="text-coffee-700 leading-relaxed mb-4">
              When you place an order through our website:
            </p>
            <ul className="list-disc list-inside text-coffee-700 space-y-2 ml-4">
              <li>All prices are in Australian Dollars (AUD) and include GST</li>
              <li>We reserve the right to refuse or cancel any order</li>
              <li>Payment must be made at the time of order or upon pickup</li>
              <li>Orders are subject to availability</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              5. Order Cancellation
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              Orders may be cancelled within 5 minutes of placement. After this period, we may have
              already begun preparing your order and cancellation may not be possible. Please contact
              us as soon as possible if you need to modify or cancel your order.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              6. Intellectual Property
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              All content on this website, including text, graphics, logos, images, and software,
              is the property of Cupino Central Cafe or its content suppliers and is protected by
              Australian and international copyright laws. You may not reproduce, distribute, or
              create derivative works without our express written permission.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              7. Limitation of Liability
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              To the fullest extent permitted by law, Cupino Central Cafe shall not be liable for
              any indirect, incidental, special, consequential, or punitive damages resulting from
              your use of or inability to use the service.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              8. Changes to Terms
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              We reserve the right to modify these terms at any time. We will notify users of any
              material changes by posting the new Terms of Service on this page. Your continued use
              of the service after any changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              9. Governing Law
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of New South
              Wales, Australia, without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">
              10. Contact Information
            </h2>
            <p className="text-coffee-700 leading-relaxed">
              If you have any questions about these Terms of Service, please contact us:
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

export default TermsOfServicePage;
