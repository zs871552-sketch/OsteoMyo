import React, { useState } from 'react';
import featureImg from '../assets/images/featureimage.jpeg';

const aboutCards = [
  {
    title: "Therapist-Designed",
    desc: "Built specifically for PT, OT, and SLP workflows. No generic EMR clutter — just clean, clinical efficiency tailored to your specialty.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-[26px] h-[26px] stroke-white" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    )
  },
  {
    title: "Save 2+ Hours Daily",
    desc: "Smart pull-forward data, custom text macros, and instant unit calculators let you finish notes before your last patient leaves.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-[26px] h-[26px] stroke-white" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    )
  },
  {
    title: "Zero-Denial Billing",
    desc: "Built-in NCCI, CCI, and 8-Minute Rule compliance engines audit your documentation live to ensure 99%+ first-pass claim acceptance.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-[26px] h-[26px] stroke-white" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    )
  }
];

export const AboutUs = () => {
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
    <section className="pt-8 pb-[84px] bg-white border-b border-[#E4ECF1]" id="about">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="text-center max-w-[900px] mx-auto mb-[48px]">
          <span className="eyebrow">About Us</span>
          <h2 className="text-[36px] font-bold mt-[12px] mb-[16px]">Empowering Rehab Therapists Worldwide</h2>
          <p className="text-[#43607A] text-[17px] leading-relaxed">
            OsteoMyo was created by physical and occupational therapists with a single mission: to eliminate documentation burnout, guarantee compliance, and help clinicians focus on what matters most — patient recovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[28px] items-stretch">
          {aboutCards.map((card, idx) => (
            <div
              key={idx}
              onClick={() => toggleClicked(idx)}
              style={clicked.has(idx) ? { borderColor: '#00B8CC' } : undefined}
              className="bg-[#F5F8FA] border-2 border-[#E4ECF1] rounded-[18px] p-[28px] text-center cursor-pointer transition-colors duration-200 hover:border-[#7FB8C4]"
            >
              <div className="w-[52px] h-[52px] rounded-[14px] bg-gradient-to-br from-[#00B4CC] to-[#0061A2] text-white flex items-center justify-center mx-auto mb-[18px] shadow-md">
                {card.icon}
              </div>
              <h4 className="text-[20px] font-bold mb-[10px] text-[#0B2A4A]">{card.title}</h4>
              <p className="text-[#43607A] text-[14.5px] leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Features = () => {
  return (
    <section className="pt-8 pb-[84px]" id="features">
      <div className="max-w-[1160px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-[52px] items-center">
        <div>
          <span className="eyebrow">Documentation</span>
          <h3 className="text-[28px] font-bold mt-[12px] mb-[14px]">Smart Charting that writes with you</h3>
          <p className="text-[#43607A] text-[16px] mb-[18px]">
            Purpose-built notes for rehab therapy — initial evaluations, daily and progress notes, and discharge summaries. Pull information forward from the last visit and let smart text fill the rest.
          </p>
          <ul className="list-none p-0 m-0 grid gap-[11px]">
            {[
              "Specialty templates for PT, OT, SLP, pediatrics, pelvic health & more",
              "Pre-charting profiles by diagnosis, body region, or payer",
              "Change note type on the fly — eval to discharge, nothing lost",
              "E-signature, note locking, and free fax & email built in"
            ].map((item, idx) => (
              <li key={idx} className="flex gap-[11px] items-start text-[15px] text-[#0B2A4A]">
                <svg className="w-[20px] h-[20px] shrink-0 mt-[1px]" viewBox="0 0 24 24" fill="none" stroke="#0090A8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[16px] overflow-hidden shadow-[0_18px_50px_rgba(11,42,74,0.12)] border border-[#E4ECF1] bg-white">
          <img src={featureImg} alt="Smart Charting Feature" className="block w-full object-cover max-h-[380px]" />
        </div>
      </div>
    </section>
  );
};
