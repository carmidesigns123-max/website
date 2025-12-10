import { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function TermsAndConditions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">Terms and Conditions</h1>
          <p className="text-gray-600 mb-8">Last Updated: November 18, 2025</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">1. Acceptance of Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                By accessing and using Carmi Designs' website (carmidesigns.com) and mobile applications, including Task Reminder Pro and Billing & Invoice Manager, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">2. Services Description</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Carmi Designs provides software development services and mobile applications designed to enhance productivity and business management. Our services include but are not limited to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>Task Reminder Pro - A voice-enabled task reminder application</li>
                <li>Billing & Invoice Manager - A professional billing and invoicing solution (coming soon)</li>
                <li>Custom software development services</li>
                <li>UI/UX design services</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">3. User Obligations</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                As a user of our services, you agree to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>Provide accurate, current, and complete information during registration</li>
                <li>Maintain the security of your account credentials</li>
                <li>Use our services in compliance with all applicable laws and regulations</li>
                <li>Not attempt to gain unauthorized access to our systems or other users' accounts</li>
                <li>Not use our services for any illegal or unauthorized purpose</li>
                <li>Not distribute malware or engage in any activity that disrupts our services</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">4. Intellectual Property Rights</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                All content, features, and functionality of our website and applications, including but not limited to text, graphics, logos, icons, images, audio clips, and software, are the exclusive property of Carmi Designs and are protected by international copyright, trademark, and other intellectual property laws.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                You may not reproduce, distribute, modify, create derivative works of, publicly display, or exploit any of our content without our express written permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">5. Privacy and Data Protection</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Your use of our services is also governed by our Privacy Policy. Please review our Privacy Policy to understand our practices regarding the collection, use, and disclosure of your personal information.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                <a href="/privacy-policy" className="text-cyan-600 hover:text-cyan-700 font-semibold">View Privacy Policy</a>
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">6. Liability Limitations</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                To the fullest extent permitted by applicable law, Carmi Designs shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>Your use or inability to use our services</li>
                <li>Any unauthorized access to or use of our servers and/or any personal information stored therein</li>
                <li>Any interruption or cessation of transmission to or from our services</li>
                <li>Any bugs, viruses, or other harmful code that may be transmitted through our services</li>
                <li>Any errors or omissions in any content or for any loss or damage incurred as a result of the use of any content posted or shared through our services</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">7. Subscription and Payment Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Some of our services may require payment. By subscribing to paid services, you agree to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>Pay all fees associated with your subscription</li>
                <li>Provide accurate and complete billing information</li>
                <li>Update your billing information promptly if it changes</li>
                <li>Subscription fees are non-refundable except as required by law</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">8. Termination</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We reserve the right to suspend or terminate your access to our services at any time, without notice, for conduct that we believe violates these Terms and Conditions or is harmful to other users, us, or third parties, or for any other reason in our sole discretion.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                You may terminate your account at any time by contacting us at <a href="mailto:mail@carmidesigns.com" className="text-cyan-600 hover:text-cyan-700">mail@carmidesigns.com</a>.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">9. Dispute Resolution</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Any disputes arising out of or relating to these Terms and Conditions or our services shall be resolved through good-faith negotiations. If the dispute cannot be resolved through negotiation, it shall be subject to the exclusive jurisdiction of the courts located in Kerala, India.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">10. Changes to Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We reserve the right to modify these Terms and Conditions at any time. We will notify users of any material changes by posting the updated terms on our website and updating the "Last Updated" date. Your continued use of our services after such changes constitutes your acceptance of the new terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">11. Governing Law</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                These Terms and Conditions shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">12. Contact Information</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <div className="bg-amber-50 p-6 rounded-lg border border-amber-100">
                <p className="font-bold text-gray-900 mb-2">Carmi Designs</p>
                <p className="text-gray-600">Email: <a href="mailto:mail@carmidesigns.com" className="text-amber-700 hover:text-amber-800">mail@carmidesigns.com</a></p>
                <p className="text-gray-600">Phone: <a href="tel:+917348929202" className="text-cyan-600 hover:text-cyan-700">+91 73489 29202</a></p>
                <p className="text-gray-600 mt-2">
                  Address: 206/E<br />
                  Kochi<br />
                  KERALA 683563<br />
                  India
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">13. Severability</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If any provision of these Terms and Conditions is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary so that these Terms and Conditions shall otherwise remain in full force and effect.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">14. Entire Agreement</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                These Terms and Conditions, together with our Privacy Policy, constitute the entire agreement between you and Carmi Designs regarding the use of our services and supersede all prior agreements and understandings.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default TermsAndConditions;
