import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What services does Carmi Designs offer?',
      answer: 'We specialize in custom software development, mobile app creation, IoT solutions with WiFi integration, embedded systems design, and UI/UX design. Our team works with businesses of all sizes to deliver innovative digital solutions tailored to your needs.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on complexity and scope. Simple applications may take 4-8 weeks, while complex systems can take 3-6 months. We provide detailed timelines during the consultation phase and maintain regular communication throughout development.',
    },
    {
      question: 'Do you provide ongoing support after launch?',
      answer: 'Yes! We offer comprehensive post-launch support including bug fixes, performance optimization, feature updates, and technical maintenance. We can discuss support packages tailored to your specific needs.',
    },
    {
      question: 'What is your development process?',
      answer: 'Our process includes: requirements gathering, system design, development with regular checkpoints, quality assurance testing, deployment, and ongoing support. We follow agile methodologies to ensure flexibility, transparency, and quality throughout the project.',
    },
    {
      question: 'Do you work with startups and enterprises?',
      answer: 'Absolutely! We work with startups, small businesses, and enterprises. Whether you need an MVP to launch quickly or a scalable enterprise solution, our team adapts to your needs, budget, and timeline.',
    },
    {
      question: 'How do you ensure code quality and security?',
      answer: 'We follow industry best practices including code reviews, automated testing, security audits, and compliance checks. Our team stays updated with the latest security standards and implements encryption, secure authentication, and data protection measures.',
    },
    {
      question: 'What IoT and embedded systems expertise do you have?',
      answer: 'We have extensive experience in IoT development including WiFi integration, embedded firmware development, sensor integration, wireless protocols (MQTT, BLE, LoRaWAN), edge computing, and complete IoT architecture design for smart home, industrial, healthcare, and environmental applications.',
    },
    {
      question: 'How can I get started with a project?',
      answer: 'Simply reach out through our contact form or email us at mail@carmidesigns.com. We\'ll schedule a consultation to understand your requirements, discuss solutions, provide a proposal, and outline the next steps.',
    },
    {
      question: 'What is your pricing model?',
      answer: 'We offer flexible pricing based on project scope, complexity, and timeline. We can work with fixed-price projects, time-and-materials models, or dedicated team arrangements. We\'ll discuss what works best for your budget during consultation.',
    },
    {
      question: 'Do you provide technical consultation before starting a project?',
      answer: 'Yes! We offer free initial consultation to understand your vision, assess technical feasibility, recommend solutions, and provide insights. This helps us create an accurate proposal and ensures we\'re the right fit for your project.',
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
