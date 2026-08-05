import React from 'react';
import heroImg from '../assets/images/heroimage.jpeg';

export const Hero = () => {
  return (
    <header className="relative overflow-hidden bg-[radial-gradient(900px_500px_at_88%_-10%,#E4FAFC_0%,transparent_60%),radial-gradient(700px_600px_at_-10%_20%,#EAF3FB_0%,transparent_55%),#fff]">
      <div className="max-w-[1160px] mx-auto px-4 pt-8 pb-[40px] grid grid-cols-1 lg:grid-cols-[1.02fr_1fr] gap-[44px] items-center">
        <div>
          <span className="eyebrow">Rehab therapy EMR</span>
          <h1 className="text-[42px] sm:text-[52px] font-extrabold mt-[16px] mb-0 tracking-tight">
            Chart at the <span className="bg-gradient-to-r from-[#00B4CC] via-[#0092AA] to-[#0061A2] bg-clip-text text-transparent">speed of care.</span>
          </h1>
          <p className="text-[18px] text-[#43607A] mt-[18px] mb-[26px] max-w-[38ch]">
            OsteoMyo is the all-in-one EMR for physical, occupational, and speech therapy — documentation, scheduling, billing, and home exercise in one place.
          </p>
          <div className="flex flex-wrap gap-[12px]">
            <a href="#demo" className="btn btn-primary">Book a demo &rarr;</a>
            <a href="#features" className="btn btn-ghost">See features</a>
          </div>
          <div className="mt-[22px] text-[13.5px] text-[#7C93A6] flex items-center gap-[10px] font-medium">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#0A6E96" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
              <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
            <span>Built for <b className="text-[#0A6E96]">PT &middot; OT &middot; SLP</b> &middot; HIPAA-secure &middot; compliance built in</span>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[16px] overflow-hidden shadow-[0_18px_50px_rgba(11,42,74,0.12)] border border-[#E4ECF1] bg-white">
            <div className="h-[34px] bg-[#EEF3F6] flex items-center gap-[7px] px-[12px] border-b border-[#E4ECF1]">
              <i className="w-[10px] h-[10px] rounded-full bg-[#CBD7DE]"></i>
              <i className="w-[10px] h-[10px] rounded-full bg-[#CBD7DE]"></i>
              <i className="w-[10px] h-[10px] rounded-full bg-[#CBD7DE]"></i>
              <span className="ml-[12px] font-['IBM_Plex_Mono'] text-[11px] text-[#7C93A6] bg-white rounded-[6px] px-[10px] py-[3px]">
                app.osteomyo.com/dashboard
              </span>
            </div>
            <img src={heroImg} alt="OsteoMyo Dashboard Preview" className="block w-full object-cover max-h-[360px]" />
          </div>

          {/* Floating Badges */}
          <div className="absolute -top-[16px] -left-[22px] bg-white rounded-[12px] shadow-[0_18px_50px_rgba(11,42,74,0.12)] border border-[#E4ECF1] p-[11px_13px] flex items-center gap-[10px] text-[12.5px] font-semibold animate-float-a">
            <span className="w-[26px] h-[26px] rounded-[8px] flex items-center justify-center bg-[#12A594] text-white font-['Sora'] font-bold text-[12px]">✓</span>
            <span>Note signed &amp; locked</span>
          </div>

          <div className="absolute -bottom-[22px] -right-[24px] bg-white rounded-[12px] shadow-[0_18px_50px_rgba(11,42,74,0.12)] border border-[#E4ECF1] p-[11px_13px] flex items-center gap-[10px] text-[12.5px] font-semibold animate-float-b">
            <span className="w-[26px] h-[26px] rounded-[8px] flex items-center justify-center bg-[#E0574F] text-white font-['Sora'] font-bold text-[12px]">!</span>
            <span>NCCI edit caught</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export const StatsStrip = () => {
  return (
    <div className="border-t border-b border-[#E4ECF1] bg-[#F5F8FA]">
      <div className="max-w-[1160px] mx-auto px-4 py-[26px] grid grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <b className="font-['Sora'] font-bold text-[22px] block text-[#0B2A4A]">Faster charting</b>
          <span className="text-[#7C93A6] text-[13px]">Pre-fill, pull-forward &amp; smart text</span>
        </div>
        <div>
          <b className="font-['Sora'] font-bold text-[22px] block text-[#0B2A4A]">Fewer denials</b>
          <span className="text-[#7C93A6] text-[13px]">Compliance checked as you write</span>
        </div>
        <div>
          <b className="font-['Sora'] font-bold text-[22px] block text-[#0B2A4A]">No double entry</b>
          <span className="text-[#7C93A6] text-[13px]">Claims flow from signed notes</span>
        </div>
        <div>
          <b className="font-['Sora'] font-bold text-[22px] block text-[#0B2A4A]">HIPAA-secure</b>
          <span className="text-[#7C93A6] text-[13px]">Encrypted, backed up, audit-logged</span>
        </div>
      </div>
    </div>
  );
};
