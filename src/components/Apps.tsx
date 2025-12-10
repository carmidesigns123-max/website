import { Bell, FileText, Download, Monitor, Smartphone, ExternalLink } from 'lucide-react';
import { useState } from 'react';

function Apps() {
  const [email, setEmail] = useState('');

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Thanks! We'll notify you at ${email} when Billing & Invoice Manager launches!`);
      setEmail('');
    }
  };

  const handleGooglePlayClick = () => {
    window.open('https://play.google.com/store/apps/details?id=com.carmidesigns.taskreminder', '_blank');
  };

  const handleMicrosoftStoreClick = () => {
    window.open('https://apps.microsoft.com/store/detail/task-reminder-pro', '_blank');
  };

  return (
    <section id="apps" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Our Apps</h2>
          <p className="text-lg text-gray-600">
            Powerful tools designed to make your life easier
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-white to-amber-50 rounded-2xl shadow-xl p-8 border border-amber-100 hover:shadow-2xl transition-shadow">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-700 to-amber-800 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                <Bell className="text-white" size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">Task Reminder Pro</h3>
                <p className="text-amber-700 font-semibold">Never Miss What Matters</p>
                <span className="inline-block mt-2 px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full uppercase">
                  Available Now
                </span>
              </div>
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">
              Never forget important tasks again! Smart voice-enabled reminders with custom intervals,
              alarm sounds, and intelligent notifications that tell you both the task AND the current time.
            </p>

            <ul className="space-y-3 mb-6">
              {[
                'Voice announcements with current time',
                'Smart repeating reminders',
                'Custom alarm sounds or silent mode',
                'Intelligent snooze options',
                'Date-specific or daily reminders',
                'Beautiful themes',
              ].map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-gradient-to-br from-amber-700 to-amber-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mb-6 p-4 bg-amber-100 rounded-lg border border-amber-300">
              <img
                src="/image.png"
                alt="Task Reminder Pro Screenshot"
                className="w-full rounded-lg shadow-md"
              />
              <p className="text-xs text-gray-600 text-center mt-2">App Interface Preview</p>
            </div>

            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Available On:
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border-2 border-green-500 rounded-lg">
                  <Smartphone size={18} className="text-green-600" />
                  <span className="text-sm font-semibold text-green-700">Android</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border-2 border-blue-300 rounded-lg">
                  <Monitor size={18} className="text-blue-600" />
                  <span className="text-sm font-semibold text-blue-700">Windows</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 border-2 border-gray-300 rounded-lg opacity-60">
                  <Monitor size={18} className="text-gray-500" />
                  <span className="text-sm font-semibold text-gray-500">macOS (Soon)</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleGooglePlayClick}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-700 to-amber-800 text-white px-6 py-3 rounded-lg font-semibold hover:from-amber-800 hover:to-amber-900 transition-all shadow-lg hover:shadow-xl"
              >
                <Download size={20} />
                Download on Google Play
                <ExternalLink size={16} />
              </button>
              <a
                href="/task-reminder-pro"
                className="w-full flex items-center justify-center gap-2 bg-white text-amber-700 px-6 py-3 rounded-lg font-semibold border-2 border-amber-700 hover:bg-amber-50 transition-all"
              >
                Learn More
                <ExternalLink size={16} />
              </a>
              <button
                onClick={handleMicrosoftStoreClick}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
              >
                <Monitor size={20} />
                Download on Microsoft Store
                <ExternalLink size={16} />
              </button>
              <button
                disabled
                className="w-full flex items-center justify-center gap-2 bg-gray-200 text-gray-500 px-6 py-3 rounded-lg font-semibold cursor-not-allowed relative"
              >
                <Monitor size={20} />
                Download for Mac
                <span className="absolute right-4 px-2 py-1 bg-orange-500 text-white text-xs font-bold rounded">
                  Coming Soon
                </span>
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-orange-50 rounded-2xl shadow-xl p-8 border border-orange-100 hover:shadow-2xl transition-shadow">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                <FileText className="text-white" size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">Billing & Invoice Manager</h3>
                <p className="text-orange-600 font-semibold">Smart Business Billing</p>
                <span className="inline-block mt-2 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full uppercase animate-pulse">
                  Coming Soon
                </span>
              </div>
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">
              Professional billing made simple. Create beautiful invoices, track payments,
              manage clients, and stay on top of your business finances with ease.
            </p>

            <ul className="space-y-3 mb-6">
              {[
                'Create professional invoices in seconds',
                'Track payments and outstanding balances',
                'Manage clients and contact information',
                'Financial reports and analytics',
                'Email invoices directly to clients',
                'Secure cloud backup',
              ].map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Launching On:
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 border-2 border-gray-300 rounded-lg opacity-60">
                  <Smartphone size={18} className="text-gray-500" />
                  <span className="text-sm font-semibold text-gray-500">Android</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 border-2 border-gray-300 rounded-lg opacity-60">
                  <Monitor size={18} className="text-gray-500" />
                  <span className="text-sm font-semibold text-gray-500">Windows</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 border-2 border-gray-300 rounded-lg opacity-60">
                  <Monitor size={18} className="text-gray-500" />
                  <span className="text-sm font-semibold text-gray-500">macOS</span>
                </div>
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-4 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl text-lg mb-4">
              <Bell size={20} />
              Join Waitlist - Get Notified at Launch!
            </button>

            <form onSubmit={handleWaitlistSubmit} className="bg-orange-50 border-2 border-dashed border-orange-300 rounded-lg p-4">
              <p className="text-orange-700 font-semibold mb-3 text-sm">
                Be the first to know when we launch!
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-2 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-500"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Notify Me
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Apps;
