import { useEffect } from 'react';
import { Download, ExternalLink, Star, Zap, Bell, Volume2, Smartphone, Monitor, ArrowRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function TaskReminderPro() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleDownload = () => {
    window.open('https://play.google.com/store/apps/details?id=com.carmidesigns.taskreminder', '_blank');
  };

  const handleMicrosoftStoreClick = () => {
    window.open('https://apps.microsoft.com/store/detail/task-reminder-pro', '_blank');
  };

  const features = [
    {
      icon: Volume2,
      title: 'Voice Announcements',
      description: 'Smart voice-enabled notifications that announce both your task and the current time',
    },
    {
      icon: Zap,
      title: 'Smart Reminders',
      description: 'Customizable repeating reminders from seconds to hours based on your needs',
    },
    {
      icon: Bell,
      title: 'Intelligent Notifications',
      description: 'Context-aware notifications that appear exactly when you need them',
    },
    {
      icon: Smartphone,
      title: 'Beautiful Themes',
      description: 'Multiple customizable themes to match your style and preference',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Productivity Enthusiast',
      text: 'Task Reminder Pro changed how I manage my daily tasks. The voice announcements keep me informed without needing to check my phone.',
      rating: 5,
    },
    {
      name: 'James K.',
      role: 'Professional',
      text: 'I use it to remind myself about medication and important meetings. The custom intervals are perfect for my routine.',
      rating: 5,
    },
    {
      name: 'Emma L.',
      role: 'Student',
      text: 'Never missed a deadline or study session again! The beautiful interface makes it a joy to use.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
                  Available Now
                </span>
                <h1 className="text-5xl font-bold mb-4 text-gray-900">Task Reminder Pro</h1>
                <p className="text-2xl text-amber-700 font-semibold mb-6">Never Miss What Matters</p>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Experience the power of intelligent reminders. Task Reminder Pro combines cutting-edge voice technology with an intuitive interface to ensure you never forget important tasks again. From medication reminders to project deadlines, we've got you covered.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleDownload}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl"
                  >
                    <Smartphone size={18} />
                    Google Play
                  </button>
                  <button
                    onClick={handleMicrosoftStoreClick}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl"
                  >
                    <Monitor size={18} />
                    Microsoft Store
                  </button>
                </div>
              </div>

              <div className="bg-amber-100 rounded-2xl p-6 shadow-xl">
                <img
                  src="/image.png"
                  alt="Task Reminder Pro Interface"
                  className="w-full rounded-xl shadow-lg"
                />
                <p className="text-center text-sm text-gray-600 mt-4">Experience the app with beautiful interface and intuitive design</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-stone-50 rounded-2xl p-12 mb-20 border border-amber-200">
              <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">Key Features</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-700 to-amber-800 rounded-lg flex items-center justify-center mb-4 shadow-md">
                        <Icon className="text-white" size={24} />
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-gray-900">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mb-20">
              <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">Use Cases</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Healthcare',
                    items: ['Medication reminders', 'Appointment follow-ups', 'Health checkups', 'Exercise routines'],
                  },
                  {
                    title: 'Work & Productivity',
                    items: ['Project deadlines', 'Meeting reminders', 'Break intervals', 'Task prioritization'],
                  },
                  {
                    title: 'Personal Life',
                    items: ['Habit building', 'Birthday reminders', 'Water intake tracking', 'Personal goals'],
                  },
                ].map((category, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold mb-4 text-gray-900">{category.title}</h3>
                    <ul className="space-y-2">
                      {category.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-600">
                          <div className="w-2 h-2 bg-amber-700 rounded-full"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-700 to-amber-900 rounded-2xl p-12 mb-20 text-white">
              <h2 className="text-3xl font-bold mb-6 text-center">What Users Love</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, idx) => (
                  <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} className="fill-yellow-300 text-yellow-300" />
                      ))}
                    </div>
                    <p className="text-white/90 mb-4 leading-relaxed">"{testimonial.text}"</p>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-white/80">{testimonial.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-12">
              <h2 className="text-3xl font-bold mb-4 text-gray-900">Technical Specifications</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Platform Requirements</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>Android 8.0 and above</li>
                    <li>Minimum 50MB storage</li>
                    <li>Internet connection for cloud backup</li>
                    <li>Location permission for timezone-based reminders</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Features</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>Offline functionality</li>
                    <li>Cloud backup and sync</li>
                    <li>Dark mode support</li>
                    <li>Multiple language support</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-20 text-center">
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Ready to Get Started?</h2>
              <p className="text-lg text-gray-600 mb-8">Download Task Reminder Pro today and transform how you manage your tasks.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl"
                >
                  <Smartphone size={20} />
                  Download on Android
                </button>
                <button
                  onClick={handleMicrosoftStoreClick}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl"
                >
                  <Monitor size={20} />
                  Download on Windows
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default TaskReminderPro;
