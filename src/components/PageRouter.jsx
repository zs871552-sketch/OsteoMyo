import React from 'react';
import { Home } from '../pages/Home';
import { AboutPage } from '../pages/AboutPage';
import { FeaturesPage } from '../pages/FeaturesPage';
import { PricingPage } from '../pages/PricingPage';

export const PageRouter = ({ activePage }) => {
  switch (activePage) {
    case 'about':
      return <AboutPage />;
    case 'features':
      return <FeaturesPage />;
    case 'pricing':
      return <PricingPage />;
    case 'home':
    default:
      return <Home />;
  }
};
