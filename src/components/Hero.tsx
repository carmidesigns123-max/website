import { ArrowRight } from 'lucide-react';

function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 bg-gradient-to-br from-white via-amber-50 to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-800 to-stone-800 bg-clip-text text-transparent">
            Innovative Design Solutions
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
            Creating powerful applications and digital experiences that make your life easier
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#apps"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-700 to-amber-800 text-white px-8 py-4 rounded-lg font-semibold hover:from-amber-800 hover:to-amber-900 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Explore Our Apps
              <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-amber-700 px-8 py-4 rounded-lg font-semibold border-2 border-amber-700 hover:bg-amber-50 transition-all"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
