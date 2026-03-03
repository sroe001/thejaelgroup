import Section from '@/components/Section'

export default function TermsOfUse() {
  const lastUpdated = 'February 25, 2026'

  return (
    <main>
      <Section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-8 text-gray-900">
            Terms of Use
          </h1>
          
          <p className="text-sm text-gray-600 mb-8">
            Last Updated: {lastUpdated}
          </p>
          
          <p className="text-gray-700 mb-8">
            Welcome to <strong>thejaelgroup.com</strong>. This website is owned and operated by <strong>The Jael Group</strong>. By accessing or using our website, you agree to be bound by these Terms of Use. If you do not agree, please do not use our site.
          </p>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            1. Intellectual Property Rights
          </h2>
          <p className="text-gray-700 mb-4">
            All content on this website—including text, graphics, logos, strategy models, coaching materials, and software—is the exclusive property of <strong>The Jael Group</strong> and is protected by copyright and trademark laws.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
            <li>You may not modify, publish, transmit, or create derivative works from any of our content without express written permission.</li>
            <li><strong>User Content:</strong> If you submit feedback or inquiries via our contact forms, you grant us a non-exclusive, royalty-free right to use that feedback to improve our services.</li>
          </ul>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            2. Professional Disclaimer
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
            <li><strong>Results Not Guaranteed:</strong> The Jael Group provides business strategy and executive coaching designed to foster breakthrough success. However, individual or organizational results depend on implementation and external factors. We do not guarantee specific financial, professional, or business outcomes.</li>
            <li><strong>Not Legal or Financial Advice:</strong> Content on this site is for educational and consultative purposes only. It does not constitute legal, tax, or medical advice. Please consult with a licensed professional for such matters.</li>
          </ul>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            3. User Conduct and Restrictions
          </h2>
          <p className="text-gray-700 mb-4">
            By using this site, you agree <strong>not</strong> to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
            <li>Use the site if you are under the age of <strong>18</strong>.</li>
            <li>Use our contact forms to send "spam," promotional materials, or unsolicited advertisements.</li>
            <li>Attempt to "scrape" data, hack the website, or interfere with its proper working.</li>
            <li>Use our proprietary Analysis Model or coaching frameworks for your own commercial gain without a formal agreement.</li>
          </ul>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            4. Payments and Cancellations
          </h2>
          <p className="text-gray-700 mb-4">
            If you purchase coaching packages or services through the website:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
            <li><strong>Payment:</strong> All fees are due at time of purchase unless otherwise agreed in a separate written contract.</li>
            <li><strong>Refund Policy:</strong> Cancellation requests must be made 48 hours in advance for a full refund. Digital products and initial consultations are non-refundable.</li>
            <li><strong>Changes:</strong> We reserve the right to change our pricing at any time.</li>
          </ul>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            5. Termination of Use
          </h2>
          <p className="text-gray-700 mb-8">
            We reserve the right, in our sole discretion, to terminate or suspend your access to all or part of the website, including our newsletter, for any reason, including breach of these Terms.
          </p>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            6. Limitation of Liability
          </h2>
          <p className="text-gray-700 mb-8">
            To the fullest extent permitted by law, <strong>The Jael Group</strong> shall not be liable for any indirect, incidental, or consequential damages arising out of your use of the website or our coaching services.
          </p>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            7. Governing Law
          </h2>
          <p className="text-gray-700 mb-8">
            These Terms are governed by and construed in accordance with the laws of the <strong>State of Ohio</strong>, without regard to its conflict of law principles. Any disputes shall be resolved in the courts of Montgomery County, Ohio.
          </p>
        </div>
      </Section>
    </main>
  )
}