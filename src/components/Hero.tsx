import { ArrowRight } from 'lucide-react';

function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 bg-gradient-to-br from-white via-cyan-50 to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-600 to-cyan-800 bg-clip-text text-transparent">
            Innovative Design Solutions
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
            Creating powerful applications and digital experiences that make your life easier
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#apps"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-cyan-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Explore Our Apps
              <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-cyan-600 px-8 py-4 rounded-lg font-semibold border-2 border-cyan-600 hover:bg-cyan-50 transition-all"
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
