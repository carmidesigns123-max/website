import Logo from './Logo';

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Apps', href: '#apps' },
    { name: 'Contact', href: '#contact' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms & Conditions', href: '/terms-and-conditions' },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-1">
            <div className="mb-4">
              <Logo className="[&_span]:text-white [&_div]:from-amber-700 [&_div]:to-amber-900" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Creating innovative software solutions that make your life easier.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-amber-600">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-amber-600 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-amber-600">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-amber-600 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-amber-600">Contact Info</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>206/E</li>
              <li>Kochi, KERALA</li>
              <li>683563, India</li>
              <li className="pt-2">
                <a href="tel:+917348929202" className="hover:text-cyan-400 transition-colors">
                  +91 73489 29202
                </a>
              </li>
              <li>
                <a href="mailto:mail@carmidesigns.com" className="hover:text-amber-600 transition-colors">
                  mail@carmidesigns.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} Carmi Designs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
