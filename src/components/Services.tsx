import { CheckCircle, Zap, Target, Shield } from 'lucide-react';

function Services() {
  const services = [
    {
      icon: Zap,
      title: 'Fast Development',
      description: 'Rapid prototyping and development with modern technologies',
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Focused on delivering solutions that meet your business objectives',
    },
    {
      icon: Shield,
      title: 'Reliable & Secure',
      description: 'Built with security best practices and robust architecture',
    },
    {
      icon: CheckCircle,
      title: 'Quality Assurance',
      description: 'Thorough testing and quality control for every project',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-amber-50 via-white to-amber-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Our Services</h2>
          <p className="text-lg text-gray-600">
            Comprehensive development services to bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-amber-200 group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-amber-700 to-amber-800 rounded-lg flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-bold mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
