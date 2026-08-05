import React from 'react';
import { LogoIcon } from './Navbar';

export const Footer = () => {
  return (
    <footer className="border-t border-[#E4ECF1] pt-[56px] pb-[34px] bg-[#F5F8FA]">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-[30px]">
          <div className="md:col-span-1">
            <div className="flex items-center gap-[11px] font-['Sora'] font-bold text-[22px] mb-[12px]">
              <LogoIcon />
              <span>Osteo<b className="text-[#00B8CC]">Myo</b></span>
            </div>
            <p className="text-[#7C93A6] text-[13.5px] max-w-[32ch]">
              The rehab-therapy EMR built for PT, OT &amp; SLP — chart faster, stay compliant, get paid.
            </p>
          </div>
          <div>
            <h5 className="font-['Sora'] text-[13px] uppercase tracking-wider text-[#0B2A4A] mb-[14px]">Product</h5>
            <div className="flex flex-col space-y-2">
              <a href="#features" className="text-[#43607A] text-[14px] hover:text-[#0A6E96] transition-colors">EMR &amp; Charting</a>
              <a href="#scheduling" className="text-[#43607A] text-[14px] hover:text-[#0A6E96] transition-colors">Scheduling</a>
              <a href="#billing" className="text-[#43607A] text-[14px] hover:text-[#0A6E96] transition-colors">Billing &amp; RCM</a>
              <a href="#hep" className="text-[#43607A] text-[14px] hover:text-[#0A6E96] transition-colors">Home Exercise</a>
            </div>
          </div>
          <div>
            <h5 className="font-['Sora'] text-[13px] uppercase tracking-wider text-[#0B2A4A] mb-[14px]">Company</h5>
            <div className="flex flex-col space-y-2">
              <a href="#about" className="text-[#43607A] text-[14px] hover:text-[#0A6E96] transition-colors">About Us</a>
              <a href="#specialties" className="text-[#43607A] text-[14px] hover:text-[#0A6E96] transition-colors">Specialties</a>
              <a href="#pricing" className="text-[#43607A] text-[14px] hover:text-[#0A6E96] transition-colors">Pricing</a>
              <a href="#security" className="text-[#43607A] text-[14px] hover:text-[#0A6E96] transition-colors">Security</a>
            </div>
          </div>
          <div>
            <h5 className="font-['Sora'] text-[13px] uppercase tracking-wider text-[#0B2A4A] mb-[14px]">Resources</h5>
            <div className="flex flex-col space-y-2">
              <a href="#help" className="text-[#43607A] text-[14px] hover:text-[#0A6E96] transition-colors">Help Center</a>
              <a href="#guide" className="text-[#43607A] text-[14px] hover:text-[#0A6E96] transition-colors">Compliance Guide</a>
              <a href="#status" className="text-[#43607A] text-[14px] hover:text-[#0A6E96] transition-colors">System Status</a>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center border-t border-[#E4ECF1] mt-[38px] pt-[22px] text-[#7C93A6] text-[13px] gap-2">
          <span>&copy; 2026 OsteoMyo &middot; Rehab Therapy EMR</span>
          <span>HIPAA-aligned &middot; Privacy &middot; Terms</span>
        </div>
      </div>
    </footer>
  );
};
