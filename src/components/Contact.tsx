import { MapPin, Phone, Mail } from 'lucide-react';

function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Location',
      content: ['206/E, Kochi, KERALA 683563', 'India'],
    },
    {
      icon: Phone,
      title: 'Phone',
      content: ['+91 73489 29202'],
      link: 'tel:+917348929202',
    },
    {
      icon: Mail,
      title: 'Email',
      content: ['mail@carmidesigns.com'],
      link: 'mailto:mail@carmidesigns.com',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-amber-50 via-white to-amber-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Get in Touch</h2>
          <p className="text-lg text-gray-600">
            Have a question or want to work together? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-amber-100 text-center"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-amber-700 to-amber-800 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-md">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{info.title}</h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="text-amber-700 hover:text-amber-800 font-medium transition-colors"
                  >
                    {info.content.map((line, idx) => (
                      <div key={idx}>{line}</div>
                    ))}
                  </a>
                ) : (
                  <div className="text-gray-600">
                    {info.content.map((line, idx) => (
                      <div key={idx} className="leading-relaxed">
                        {line}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Contact;
