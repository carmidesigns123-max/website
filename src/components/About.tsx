import { Code, Palette, Smartphone } from 'lucide-react';

function About() {
  const features = [
    {
      icon: Smartphone,
      title: 'Mobile Applications',
      description: 'Building intuitive and powerful mobile apps for Android and desktop platforms',
    },
    {
      icon: Code,
      title: 'Software Development',
      description: 'Custom software solutions tailored to your business needs',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, user-friendly interfaces that enhance user experience',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">About Carmi Designs</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            We specialize in creating innovative software solutions that solve real-world problems.
            Our mission is to develop applications that are not only functional but also delightful to use.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-50 to-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-amber-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-amber-700 to-amber-800 rounded-lg flex items-center justify-center mb-4 shadow-md">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
