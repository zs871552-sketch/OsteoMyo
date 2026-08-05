import React, { useState } from 'react';
import logoImg from '../assets/images/logo.jpeg';

export const LogoIcon = () => (
  <img src={logoImg} alt="OsteoMyo Logo" className="w-[38px] h-[38px] object-contain rounded-[8px]" />
);

export const Navbar = ({ activePage, setActivePage }) => {
  const handleNav = (pageName) => {
    setActivePage(pageName);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E4ECF1] transition-all">
      <div className="max-w-[1160px] mx-auto px-6 h-[70px] flex items-center justify-between gap-6">
        <button onClick={() => handleNav('home')} className="flex items-center gap-[11px] font-['Sora'] font-bold text-[22px] text-left hover:opacity-80 transition-opacity">
          <LogoIcon />
          <span>Osteo<b className="text-[#00B8CC]">Myo</b></span>
        </button>

        <div className="hidden md:flex items-center gap-[26px] font-medium text-[#43607A] text-[15px]">
          <button 
            onClick={() => handleNav('home')} 
            className={`hover:text-[#0A6E96] transition-colors ${activePage === 'home' ? 'text-[#0A6E96] font-bold border-b-2 border-[#0A6E96] pb-1' : ''}`}
          >
            Home
          </button>
          <button 
            onClick={() => handleNav('about')} 
            className={`hover:text-[#0A6E96] transition-colors ${activePage === 'about' ? 'text-[#0A6E96] font-bold border-b-2 border-[#0A6E96] pb-1' : ''}`}
          >
            About Us
          </button>
          <button 
            onClick={() => handleNav('features')} 
            className={`hover:text-[#0A6E96] transition-colors ${activePage === 'features' ? 'text-[#0A6E96] font-bold border-b-2 border-[#0A6E96] pb-1' : ''}`}
          >
            Features
          </button>
          <button 
            onClick={() => handleNav('pricing')} 
            className={`hover:text-[#0A6E96] transition-colors ${activePage === 'pricing' ? 'text-[#0A6E96] font-bold border-b-2 border-[#0A6E96] pb-1' : ''}`}
          >
            Pricing
          </button>
        </div>

        <div className="flex items-center gap-[14px]">
          <a href="#signin" className="font-semibold text-[#43607A] text-[15px] hover:text-[#0090A8] transition-colors hidden sm:block">Sign in</a>
          <button onClick={() => handleNav('pricing')} className="btn btn-primary">Book a demo</button>
        </div>
      </div>
    </nav>
  );
};
