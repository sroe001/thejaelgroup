import Section from '@/components/Section'

export default function PrivacyPolicy() {
  const lastUpdated = 'February 25, 2026'

  return (
    <main>
      <Section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-8 text-gray-900">
            Privacy Policy for The Jael Group
          </h1>
          
          <p className="text-sm text-gray-600 mb-8">
            Last Updated: {lastUpdated}
          </p>
          
          <p className="text-gray-700 mb-8">
            At <strong>The Jael Group</strong>, we value your privacy and are committed to protecting your personal data. This Privacy Policy outlines how we collect, use, and safeguard your information when you visit <strong>thejaelgroup.com</strong>.
          </p>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            1. Information We Collect
          </h2>
          <p className="text-gray-700 mb-4">
            We collect information that you voluntarily provide to us and information collected automatically through your use of our site.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
            <li><strong>Personal Information:</strong> Name, email address, phone number, and job title. This is usually collected via contact forms or newsletter sign-ups.</li>
            <li><strong>Usage Data:</strong> IP addresses, browser type, and pages visited, collected automatically via Google Analytics.</li>
          </ul>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            2. How We Use Your Information
          </h2>
          <p className="text-gray-700 mb-4">
            We use your data to provide our services and improve your experience, specifically to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
            <li>Respond to your inquiries regarding executive coaching and business strategy.</li>
            <li>Send marketing updates and newsletters (only with your consent).</li>
            <li>Analyze website traffic to improve our content and user interface.</li>
          </ul>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            3. Legal Basis for Processing (GDPR/CCPA)
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
            <li><strong>Consent:</strong> When you sign up for our newsletter.</li>
            <li><strong>Contract:</strong> When we need your info to provide coaching or consulting services.</li>
            <li><strong>Legitimate Interest:</strong> For website analytics and business improvements.</li>
          </ul>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            4. Data Sharing and Third Parties
          </h2>
          <p className="text-gray-700 mb-4">
            We do not sell your personal data. We share your information only with trusted service providers to run our business:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
            <li><strong>Mailchimp:</strong> For managing our email newsletters.</li>
            <li><strong>CRM Systems:</strong> To manage our client relationships and service history.</li>
            <li><strong>Google Analytics:</strong> To understand website performance.</li>
          </ul>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            5. Your Rights and Choices
          </h2>
          <p className="text-gray-700 mb-4">
            Depending on your location (including California and the EU), you have the following rights:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
            <li><strong>Access/Portability:</strong> Request a copy of the data we hold about you.</li>
            <li><strong>Deletion:</strong> Request that we erase your personal information.</li>
            <li><strong>Opt-Out:</strong> Unsubscribe from marketing emails at any time using the "unsubscribe" link.</li>
          </ul>
          <p className="text-gray-700 mb-8">
            To exercise these rights, please contact us at: <strong>TheJaelGroup@gmail.com</strong>
          </p>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            6. Data Security and Retention
          </h2>
          <p className="text-gray-700 mb-8">
            We implement industry-standard security measures to protect your data. We retain your personal information only as long as necessary to fulfill the purposes outlined in this policy or to comply with legal obligations.
          </p>
          
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-900">
            7. Cookies
          </h2>
          <p className="text-gray-700 mb-8">
            We use cookies to track website activity. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
          </p>
          
          <div className="mt-12 p-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Important Note
            </h3>
            <p className="text-gray-700">
              For full compliance with the CAN-SPAM Act and CCPA, we recommend adding a business mailing address to this policy. If you would like us to add one, please provide your business address.
            </p>
          </div>
        </div>
      </Section>
    </main>
  )
}