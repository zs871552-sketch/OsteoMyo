import React, { useState } from 'react';

export const Pricing = () => {
  const [clicked, setClicked] = useState(() => new Set());
  const toggleClicked = (idx) => {
    setClicked((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <section className="py-[84px] pt-0" id="pricing">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="text-center max-w-[640px] mx-auto mb-[46px]">
          <span className="eyebrow">Pricing</span>
          <h2 className="text-[36px] font-bold mt-[12px] mb-0">Plans that scale with your practice</h2>
          <p className="text-[#43607A] text-[17px] mt-2">Simple per-provider pricing. Talk to us for a tailored quote.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[22px] items-start">
          {/* Starter */}
          <div
            onClick={() => toggleClicked(0)}
            style={clicked.has(0) ? { borderColor: '#00B8CC' } : undefined}
            className="reveal border-2 border-[#E4ECF1] rounded-[18px] p-[28px] bg-white hover-card-lift-pricing cursor-pointer transition-colors duration-200"
          >
            <h4 className="text-[20px] font-semibold">Starter</h4>
            <div className="font-['Sora'] font-bold text-[34px] my-[12px]">
              $99<small className="font-['Inter'] text-[14px] font-medium text-[#7C93A6]">/provider / mo</small>
            </div>
            <div className="text-[#7C93A6] text-[13.5px] mb-[18px]">Solo clinicians &amp; new practices.</div>
            <ul className="list-none p-0 m-0 mb-[22px] grid gap-[10px]">
              {["EMR & Smart Charting", "Scheduling & reminders", "Digital intake", "Home exercise program"].map((item, idx) => (
                <li key={idx} className="text-[14px] flex gap-[9px] text-[#0B2A4A]">
                  <svg className="w-[18px] h-[18px] shrink-0 stroke-[#0090A8]" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="#demo" className="btn btn-ghost w-full justify-center">Start free trial</a>
          </div>

          {/* Enhanced Popular */}
          <div
            onClick={() => toggleClicked(1)}
            style={clicked.has(1) ? { borderColor: '#00B8CC' } : undefined}
            className="reveal border-2 border-[#0090A8] rounded-[18px] p-[28px] bg-white shadow-[0_18px_50px_rgba(11,42,74,0.12)] relative hover-card-lift-pricing cursor-pointer transition-colors duration-200"
          >
            <div className="absolute -top-[13px] left-[28px] bg-gradient-to-r from-[#00B4CC] via-[#0092AA] to-[#0061A2] text-white text-[12px] font-semibold px-[12px] py-[5px] rounded-[20px]">
              Most popular
            </div>
            <h4 className="text-[20px] font-semibold">Enhanced</h4>
            <div className="font-['Sora'] font-bold text-[34px] my-[12px]">Custom</div>
            <div className="text-[#7C93A6] text-[13.5px] mb-[18px]">Growing multi-provider clinics.</div>
            <ul className="list-none p-0 m-0 mb-[22px] grid gap-[10px]">
              {["Everything in Starter", "Billing & payments", "Compliance engine & MIPS", "Outcomes & analytics"].map((item, idx) => (
                <li key={idx} className="text-[14px] flex gap-[9px] text-[#0B2A4A]">
                  <svg className="w-[18px] h-[18px] shrink-0 stroke-[#0090A8]" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="#demo" className="btn btn-primary w-full justify-center">Book a demo</a>
          </div>

          {/* Ultimate */}
          <div
            onClick={() => toggleClicked(2)}
            style={clicked.has(2) ? { borderColor: '#00B8CC' } : undefined}
            className="reveal border-2 border-[#E4ECF1] rounded-[18px] p-[28px] bg-white hover-card-lift-pricing cursor-pointer transition-colors duration-200"
          >
            <h4 className="text-[20px] font-semibold">Ultimate</h4>
            <div className="font-['Sora'] font-bold text-[34px] my-[12px]">Custom</div>
            <div className="text-[#7C93A6] text-[13.5px] mb-[18px]">Larger &amp; multi-location groups.</div>
            <ul className="list-none p-0 m-0 mb-[22px] grid gap-[10px]">
              {["Everything in Enhanced", "Full-service RCM", "Virtual visits & Rehab AI", "Practice Intelligence & integrations"].map((item, idx) => (
                <li key={idx} className="text-[14px] flex gap-[9px] text-[#0090A8]" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <svg className="w-[18px] h-[18px] shrink-0 stroke-[#0090A8]" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="#demo" className="btn btn-ghost w-full justify-center">Talk to sales</a>
          </div>
        </div>
      </div>
    </section>
  );
};
