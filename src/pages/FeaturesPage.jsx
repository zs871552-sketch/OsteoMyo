import React from 'react';
import { Features } from '../components/Features';
import { Compliance, PlatformGrid } from '../components/Compliance';

export const FeaturesPage = () => {
  return (
    <div className="pt-2 pb-12">
      <Features />
      <Compliance />
      <PlatformGrid />
    </div>
  );
};
