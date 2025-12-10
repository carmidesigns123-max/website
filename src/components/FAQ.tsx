import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What is Task Reminder Pro?',
      answer: 'Task Reminder Pro is a voice-enabled reminder application that helps you never forget important tasks. It announces both your task and the current time, making it easy to stay on top of your responsibilities without constantly checking your phone.',
    },
    {
      question: 'Is Task Reminder Pro available on all platforms?',
      answer: 'Task Reminder Pro is currently available on Android through Google Play Store and on Windows through Microsoft Store. macOS version coming soon. We\'re continuously working on expanding to more platforms.',
    },
    {
      question: 'Can I set custom alarm sounds?',
      answer: 'Yes! Task Reminder Pro offers multiple built-in alarm sounds and also allows you to choose silent mode if you prefer visual notifications only.',
    },
    {
      question: 'How do smart repeating reminders work?',
      answer: 'Smart reminders allow you to set custom intervals ranging from seconds to hours. You can configure them to repeat daily, on specific days, or just once. The app intelligently schedules reminders based on your preferences.',
    },
    {
      question: 'What is the Billing & Invoice Manager app?',
      answer: 'Billing & Invoice Manager is our upcoming app designed for small business owners and freelancers. It helps you create professional invoices, track payments, manage clients, and generate financial reports. It will be available on Android, Windows, and macOS.',
    },
    {
      question: 'When will Billing & Invoice Manager be available?',
      answer: 'We\'re currently in the final stages of development. You can join our waitlist on the Apps section of our website to be notified as soon as it launches.',
    },
    {
      question: 'Do you offer custom development services?',
      answer: 'Yes! We specialize in custom software development, mobile app development, UI/UX design, and IoT solutions. Contact us to discuss your project requirements.',
    },
    {
      question: 'What IoT services do you offer?',
      answer: 'We provide comprehensive IoT development services including WiFi-enabled devices, embedded systems design, IoT connectivity solutions, and security implementation for smart home automation, industrial IoT, healthcare devices, and environmental monitoring.',
    },
    {
      question: 'Is my data safe with your apps?',
      answer: 'Yes, we prioritize security and implement encryption, secure authentication, and best practices for data protection. All data transmission is encrypted, and we comply with privacy regulations.',
    },
    {
      question: 'How do I contact support?',
      answer: 'You can reach us at mail@carmidesigns.com. We\'re here to help with any questions or issues you might have.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-gradient-to-br from-amber-50 via-white to-amber-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our apps and services
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md border border-amber-100 hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 hover:bg-amber-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-900 text-left">{faq.question}</h3>
                <ChevronDown
                  size={20}
                  className={`text-amber-700 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 border-t border-amber-100">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-12 text-center">
          <p className="text-gray-600 mb-4">Didn't find what you're looking for?</p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-700 to-amber-800 text-white px-8 py-3 rounded-lg font-semibold hover:from-amber-800 hover:to-amber-900 transition-all shadow-lg hover:shadow-xl"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
