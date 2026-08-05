import { useState, useEffect } from 'react';

export const useAppNavigation = () => {
  const getInitialPage = () => {
    const hash = window.location.hash.replace('#', '');
    if (['about', 'features', 'pricing'].includes(hash)) {
      return hash;
    }
    return 'home';
  };

  const [activePage, setActivePage] = useState(getInitialPage);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['about', 'features', 'pricing'].includes(hash)) {
        setActivePage(hash);
      } else {
        setActivePage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Scroll reveal observer (triggers every time on scroll)
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        } else {
          entry.target.classList.remove('active');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.15,
    });

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activePage]);

  const changePage = (pageName) => {
    setActivePage(pageName);
    if (pageName === 'home') {
      window.location.hash = '';
    } else {
      window.location.hash = pageName;
    }
  };

  return { activePage, changePage };
};
