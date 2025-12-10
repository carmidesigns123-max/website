import { Wifi, Cpu, Zap, Shield, ArrowRight, CheckCircle } from 'lucide-react';

function IoT() {
  const technologies = [
    {
      icon: Wifi,
      title: 'WiFi Integration',
      description: 'Advanced wireless connectivity solutions for seamless device communication',
      features: ['802.11 Protocol Support', 'Cloud Connectivity', 'Real-time Sync', 'Low-power Operations'],
    },
    {
      icon: Cpu,
      title: 'Embedded Systems',
      description: 'Custom firmware and hardware solutions for intelligent devices',
      features: ['ARM-based Microcontrollers', 'Real-time OS', 'Sensor Integration', 'Edge Computing'],
    },
    {
      icon: Zap,
      title: 'IoT Connectivity',
      description: 'Reliable communication protocols for connected ecosystems',
      features: ['MQTT Protocol', 'CoAP Support', 'BLE Integration', 'Multi-device Coordination'],
    },
    {
      icon: Shield,
      title: 'Security & Privacy',
      description: 'Enterprise-grade security for your IoT infrastructure',
      features: ['Encryption Standards', 'Authentication', 'Data Protection', 'Compliance Ready'],
    },
  ];

  const solutions = [
    {
      category: 'Smart Home Automation',
      description: 'Intelligent home control systems with WiFi-enabled devices',
      applications: ['Lighting Control', 'Climate Management', 'Security Systems', 'Energy Monitoring'],
    },
    {
      category: 'Industrial IoT',
      description: 'Robust embedded systems for industrial and manufacturing environments',
      applications: ['Equipment Monitoring', 'Predictive Maintenance', 'Production Analytics', 'Quality Control'],
    },
    {
      category: 'Healthcare Devices',
      description: 'Connected medical devices with secure data transmission',
      applications: ['Patient Monitoring', 'Wearable Devices', 'Data Collection', 'Health Analytics'],
    },
    {
      category: 'Environmental Monitoring',
      description: 'Sensor networks for real-time environmental data collection',
      applications: ['Weather Stations', 'Air Quality Monitoring', 'Water Quality Sensors', 'Pollution Tracking'],
    },
  ];

  return (
    <section id="iot" className="py-20 bg-gradient-to-br from-amber-50 via-white to-stone-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">IoT Development</h2>
          <p className="text-lg text-gray-600">
            Expert development in WiFi-enabled devices and embedded systems for the connected future
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-20 max-w-6xl mx-auto">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-8 border border-amber-100 group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-700 to-amber-800 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform flex-shrink-0">
                    <Icon className="text-white" size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">{tech.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{tech.description}</p>
                  </div>
                </div>

                <ul className="space-y-2">
                  {tech.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700 text-sm">
                      <div className="w-2 h-2 bg-amber-700 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-12 border border-amber-100 mb-20 max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold mb-12 text-gray-900 text-center">
            IoT Solutions & Applications
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <div key={index} className="border-l-4 border-amber-700 pl-6 py-4">
                <h4 className="text-xl font-bold text-gray-900 mb-2">{solution.category}</h4>
                <p className="text-gray-600 mb-4">{solution.description}</p>
                <div className="flex flex-wrap gap-2">
                  {solution.applications.map((app, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-700 to-amber-900 rounded-2xl shadow-2xl p-12 text-white max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">Why Choose Our IoT Services?</h3>
              <ul className="space-y-3">
                {[
                  'Expert team with years of embedded systems experience',
                  'Custom solutions tailored to your specific needs',
                  'Scalable architecture for future growth',
                  'Energy-efficient designs for long-term operation',
                  'Comprehensive testing and quality assurance',
                  'Ongoing support and maintenance services',
                ].map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle size={20} className="flex-shrink-0 mt-1" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Cpu className="text-amber-100" size={24} />
                  <div>
                    <p className="font-semibold">Multi-Platform Support</p>
                    <p className="text-sm text-white/80">ESP32, Arduino, ARM-based MCUs</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Wifi className="text-amber-100" size={24} />
                  <div>
                    <p className="font-semibold">Wireless Technologies</p>
                    <p className="text-sm text-white/80">WiFi, BLE, Bluetooth, LoRaWAN</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="text-amber-100" size={24} />
                  <div>
                    <p className="font-semibold">Security First</p>
                    <p className="text-sm text-white/80">Encryption, secure boot, OTA updates</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 text-center">
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Ready to bring your IoT project to life? Let's discuss your requirements and build the perfect solution together.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-700 to-amber-800 text-white px-8 py-4 rounded-lg font-semibold hover:from-amber-800 hover:to-amber-900 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Start Your IoT Project
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default IoT;
