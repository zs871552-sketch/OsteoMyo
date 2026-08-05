import React from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageRouter } from './components/PageRouter';
import { useAppNavigation } from './hooks/useAppNavigation';

export default function App() {
  const { activePage, changePage } = useAppNavigation();

  return (
    <div className="min-h-screen bg-white text-[#0B2A4A] selection:bg-[#00B8CC] selection:text-white">
      {/* SHARED NAVBAR COMPONENT */}
      <Navbar activePage={activePage} setActivePage={changePage} />

      {/* RENDER CURRENT PAGE WITH SCROLL UP ANIMATION */}
      <main key={activePage} className="animate-page-enter">
        <PageRouter activePage={activePage} />
      </main>

      {/* SHARED FOOTER COMPONENT */}
      <Footer />
    </div>
  );
}
