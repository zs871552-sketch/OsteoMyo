import React, { useState } from 'react';
import { Hero, StatsStrip } from '../components/Hero';
import { AboutUs, Features } from '../components/Features';
import { Compliance, PlatformGrid } from '../components/Compliance';
import { Pricing } from '../components/Pricing';

export const Home = () => {
  const [clickedSpecialty, setClickedSpecialty] = useState(() => new Set());
  const toggleSpecialty = (idx) => {
    setClickedSpecialty((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const [clickedStep, setClickedStep] = useState(() => new Set());
  const toggleStep = (idx) => {
    setClickedStep((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <>
      <Hero />
      <StatsStrip />
      <AboutUs />
      <Features />
      <Compliance />
      <PlatformGrid />

      {/* SPECIALTIES SECTION */}
      <section className="py-[84px] pt-0" id="specialties">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="text-center max-w-[640px] mx-auto mb-[46px]">
            <span className="eyebrow">Built for your practice</span>
            <h2 className="text-[36px] font-bold mt-[12px] mb-0">One EMR, every rehab specialty</h2>
          </div>
          <div className="flex flex-wrap gap-[12px] justify-center max-w-[820px] mx-auto">
            {[
              { code: "PT", label: "Physical therapy" },
              { code: "OT", label: "Occupational therapy" },
              { code: "SLP", label: "Speech-language" },
              { label: "Pediatrics" },
              { label: "Pelvic health" },
              { label: "Neuro rehab" },
              { label: "Vestibular & balance" },
              { label: "Hand therapy" },
              { label: "Sports medicine" },
              { label: "Feeding therapy" },
              { label: "Counseling" }
            ].map((s, idx) => (
              <div
                key={idx}
                onClick={() => toggleSpecialty(idx)}
                style={clickedSpecialty.has(idx) ? { borderColor: '#00B8CC' } : undefined}
                className="bg-[#F5F8FA] border-2 border-[#E4ECF1] rounded-[24px] px-[18px] py-[10px] font-semibold text-[14.5px] text-[#43607A] hover:border-[#00B8CC] hover:text-[#0B2A4A] transition-colors cursor-pointer"
              >
                {s.code && <b className="text-[#0A6E96] mr-1.5">{s.code}</b>}
                {s.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THREE STEPS SECTION */}
      <section className="py-[84px] pt-0">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="text-center max-w-[640px] mx-auto mb-[46px]">
            <span className="eyebrow">Getting started</span>
            <h2 className="text-[36px] font-bold mt-[12px] mb-0">Live in three steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
            {[
              { num: 1, title: "Set up your clinic", desc: "Add providers, locations, payers, and roles. Import your patients and templates." },
              { num: 2, title: "Document & schedule", desc: "Book visits, run digital intake, and chart with specialty templates and smart text." },
              { num: 3, title: "Bill & grow", desc: "Send clean claims from your notes, track outcomes, and watch the dashboards." }
            ].map((step, idx) => (
              <div
                key={idx}
                onClick={() => toggleStep(idx)}
                style={clickedStep.has(idx) ? { borderColor: '#00B8CC' } : undefined}
                className="relative p-[26px] border-2 border-[#E4ECF1] rounded-[16px] bg-white cursor-pointer transition-colors duration-200 hover:border-[#7FB8C4]"
              >
                <div className="w-[38px] h-[38px] rounded-[11px] bg-gradient-to-br from-[#00B4CC] via-[#0092AA] to-[#0061A2] text-white flex items-center justify-center font-['Sora'] font-bold mb-[14px]">
                  {step.num}
                </div>
                <h4 className="text-[18px] font-semibold mb-[8px]">{step.title}</h4>
                <p className="text-[#43607A] text-[14.5px] m-0">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Pricing />

      {/* TESTIMONIAL QUOTE SECTION */}
      <section className="py-[84px] pt-0">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="bg-gradient-to-br from-[#E9FBFD] to-[#EAF4FB] rounded-[24px] p-[52px] text-center max-w-[900px] mx-auto">
            <p className="font-['Sora'] font-semibold text-[22px] sm:text-[26px] leading-[1.4] text-[#0B2A4A] mb-[20px]">
              &ldquo;We cut charting time dramatically and stopped chasing denials — the compliance alerts catch things before claims go out.&rdquo;
            </p>
            <div className="text-[#43607A] font-semibold">
              Clinic Director <span className="text-[#7C93A6] font-normal">&middot; sample testimonial</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND SECTION */}
      <section className="py-[84px] pt-0" id="demo">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="bg-[#0A2540] rounded-[24px] p-[56px] text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(700px_360px_at_50%_-20%,rgba(0,184,204,0.35),transparent_60%)] pointer-events-none"></div>
            <h2 className="relative text-white text-[34px] font-bold font-['Sora']">See OsteoMyo in your workflow</h2>
            <p className="relative text-[#B9D6E2] text-[17px] my-[14px] mb-[28px]">
              Book a walkthrough and we&rsquo;ll show you charting, compliance, and billing end to end.
            </p>
            <div className="relative flex gap-[12px] justify-center flex-wrap">
              <a href="#book" className="btn btn-white">Book a demo</a>
              <a href="#overview" className="btn btn-outline-white">Watch overview</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
