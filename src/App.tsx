import { useEffect } from 'react';
import Home from './pages/Home';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import TaskReminderPro from './pages/TaskReminderPro';

function App() {
  const path = window.location.pathname;

  useEffect(() => {
    const handleScroll = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.hash) {
        const href = target.getAttribute('href');
        if (href?.startsWith('#')) {
          e.preventDefault();
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    document.addEventListener('click', handleScroll);
    return () => document.removeEventListener('click', handleScroll);
  }, []);

  useEffect(() => {
    if (path === '/') {
      document.title = 'Carmi Designs - Innovative Design Solutions';
    } else if (path === '/privacy-policy') {
      document.title = 'Privacy Policy - Carmi Designs';
    } else if (path === '/terms-and-conditions') {
      document.title = 'Terms and Conditions - Carmi Designs';
    } else if (path === '/task-reminder-pro') {
      document.title = 'Task Reminder Pro - Carmi Designs';
    }
  }, [path]);

  if (path === '/privacy-policy') {
    return <PrivacyPolicy />;
  }

  if (path === '/terms-and-conditions') {
    return <TermsAndConditions />;
  }

  if (path === '/task-reminder-pro') {
    return <TaskReminderPro />;
  }

  return <Home />;
}

export default App;
