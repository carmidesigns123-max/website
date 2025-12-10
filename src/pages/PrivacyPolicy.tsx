import { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last Updated: November 18, 2025</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Introduction</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Welcome to Carmi Designs ("we," "our," or "us"). We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website (carmidesigns.com) or use our mobile applications, including Task Reminder Pro and our upcoming Billing & Invoice Manager.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Information We Collect</h2>

              <h3 className="text-xl font-bold mb-3 text-gray-800">Personal Information</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                We may collect the following types of personal information:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li><strong>Contact Information</strong>: Name, email address, phone number, mailing address</li>
                <li><strong>Account Information</strong>: Username, password, and account preferences</li>
                <li><strong>Payment Information</strong>: Billing address and payment method details (processed securely through third-party payment processors)</li>
                <li><strong>Communication Data</strong>: Messages, feedback, and support requests you send to us</li>
              </ul>

              <h3 className="text-xl font-bold mb-3 text-gray-800">Usage Information</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                When you use our services, we automatically collect:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li><strong>Device Information</strong>: Device type, operating system, unique device identifiers</li>
                <li><strong>Log Data</strong>: IP address, browser type, access times, pages viewed</li>
                <li><strong>App Usage Data</strong>: Features used, session duration, app performance metrics</li>
                <li><strong>Location Data</strong>: General location based on IP address (precise location only with your permission)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">How We Use Your Information</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We use the collected information for:
              </p>
              <ol className="list-decimal pl-6 text-gray-600 space-y-2 mb-4">
                <li><strong>Service Delivery</strong>: To provide, maintain, and improve our apps and services</li>
                <li><strong>Account Management</strong>: To create and manage your account</li>
                <li><strong>Communication</strong>: To respond to inquiries, send updates, and provide customer support</li>
                <li><strong>Personalization</strong>: To customize your experience and recommend features</li>
                <li><strong>Analytics</strong>: To understand usage patterns and improve our services</li>
                <li><strong>Security</strong>: To detect, prevent, and address technical issues and fraud</li>
                <li><strong>Legal Compliance</strong>: To comply with legal obligations and enforce our terms</li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Data Storage and Security</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We implement appropriate technical and organizational measures including encryption of data in transit and at rest, regular security assessments, access controls and authentication, and secure development practices.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Data Sharing and Disclosure</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We do NOT sell your personal information. We may share your data only with service providers who perform services on our behalf, when required by law, or in the event of a business transfer.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Your Rights and Choices</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                You have the following rights regarding your personal data:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>Request access to your personal data</li>
                <li>Request a copy of your data in a portable format</li>
                <li>Update or correct inaccurate information</li>
                <li>Request deletion of your personal data</li>
                <li>Unsubscribe from marketing communications</li>
                <li>Disable notifications in app settings</li>
                <li>Opt out of analytics tracking</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mb-4">
                To exercise these rights, contact us at: <a href="mailto:privacy@carmidesigns.com" className="text-cyan-600 hover:text-cyan-700">privacy@carmidesigns.com</a>
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Contact Us</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-amber-50 p-6 rounded-lg border border-amber-100">
                <p className="font-bold text-gray-900 mb-2">Carmi Designs</p>
                <p className="text-gray-600">Email: <a href="mailto:privacy@carmidesigns.com" className="text-amber-700 hover:text-amber-800">privacy@carmidesigns.com</a></p>
                <p className="text-gray-600">Phone: <a href="tel:+917348929202" className="text-cyan-600 hover:text-cyan-700">+91 73489 29202</a></p>
                <p className="text-gray-600 mt-2">
                  Address: 206/E<br />
                  Kochi<br />
                  KERALA 683563<br />
                  India
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default PrivacyPolicy;
