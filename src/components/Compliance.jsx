import React, { useState } from 'react';

export const Compliance = () => {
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
    <section className="py-[84px] pt-0" id="compliance">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="bg-[#0A2540] text-white rounded-[24px] p-[52px_44px] relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(600px_360px_at_90%_0%,rgba(0,184,204,0.4),transparent_60%)] pointer-events-none"></div>
          <h2 className="relative font-['Sora'] text-[32px] font-bold max-w-[20ch]">Compliance built into every note</h2>
          <p className="relative text-[#B9D6E2] text-[16px] max-w-[52ch] mt-[14px] mb-[34px]">
            OsteoMyo checks your documentation in real time and flags issues before a claim ever goes out — so you reduce audit risk and get paid the first time.
          </p>
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-[16px]">
            {/* Compliance boxes */}
            {[
              { title: "8-MIN RULE", subtitle: "Units, calculated", desc: "Timed-code units suggested from treatment minutes." },
              { title: "NCCI · CCI", subtitle: "Edit alerts", desc: "Invalid code pairs flagged with the right modifier." },
              { title: "KX · THRESHOLD", subtitle: "Therapy cap tracking", desc: "Know when to append KX as patients near the cap." },
              { title: "MIPS", subtitle: "Quality measures", desc: "Capture and track measures without extra clicks." },
              { title: "FLR", subtitle: "Functional reporting", desc: "Required fields prompted at the right visits." },
              { title: "CUSTOM", subtitle: "Your own alerts", desc: "Payer caps, allergies, fall risk — you decide." }
            ].map((box, idx) => (
              <div
                key={idx}
                onClick={() => toggleClicked(idx)}
                style={clicked.has(idx) ? { borderColor: '#00B8CC' } : undefined}
                className="reveal hover-dark-card cursor-pointer bg-white/5 border border-white/10 rounded-[14px] p-[18px] backdrop-blur-sm transition-colors duration-200"
              >
                <div className="font-['IBM_Plex_Mono'] font-semibold text-[#00B8CC] text-[13px]">{box.title}</div>
                <b className="font-['Sora'] text-[16px] block mt-[8px] mb-[4px]">{box.subtitle}</b>
                <span className="text-[#AECBD8] text-[13px]">{box.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const PlatformGrid = () => {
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
    <section className="py-[84px] pt-0">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="text-center max-w-[640px] mx-auto mb-[46px] reveal">
          <span className="eyebrow">One platform</span>
          <h2 className="text-[36px] font-bold mt-[12px] mb-0">Everything a rehab practice runs on</h2>
          <p className="text-[#43607A] text-[17px] mt-2">From the front desk to the back office — the whole visit, connected.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {[
            {
              title: "Scheduling",
              desc: "Multi-provider calendar with text, email & phone reminders that cut no-shows.",
              icon: (
                <svg viewBox="0 0 24 24" className="w-[23px] h-[23px] stroke-[#0A6E96]" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M3 9h18M8 2v4M16 2v4"/>
                </svg>
              )
            },
            {
              title: "Billing & RCM",
              desc: "Charges flow from signed notes to clean claims, payments, and A/R reporting.",
              icon: (
                <svg viewBox="0 0 24 24" className="w-[23px] h-[23px] stroke-[#0A6E96]" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h4"/>
                </svg>
              )
            },
            {
              title: "Home Exercise",
              desc: "Assign from 5,500+ exercises with video and in-app messaging — adherence syncs back.",
              icon: (
                <svg viewBox="0 0 24 24" className="w-[23px] h-[23px] stroke-[#0A6E96]" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 14l4-1 5-8 3 2-3 6 5 2-1 4"/><circle cx="17" cy="5" r="2"/>
                </svg>
              )
            },
            {
              title: "Outcomes",
              desc: "200+ standardized measures with trends that prove progress to patients and payers.",
              icon: (
                <svg viewBox="0 0 24 24" className="w-[23px] h-[23px] stroke-[#0A6E96]" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>
                </svg>
              )
            },
            {
              title: "Virtual Visits",
              desc: "Launch documented telehealth right from the schedule, no extra tools.",
              icon: (
                <svg viewBox="0 0 24 24" className="w-[23px] h-[23px] stroke-[#0A6E96]" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>
                </svg>
              )
            },
            {
              title: "Practice Intelligence",
              desc: "Dashboards for visits, cancellations, productivity, revenue, and compliance.",
              icon: (
                <svg viewBox="0 0 24 24" className="w-[23px] h-[23px] stroke-[#0A6E96]" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>
                </svg>
              )
            }
          ].map((f, idx) => (
            <div
              key={idx}
              onClick={() => toggleClicked(idx)}
              style={clicked.has(idx) ? { borderColor: '#00B8CC' } : undefined}
              className="reveal bg-white border-2 border-[#E4ECF1] rounded-[16px] p-[24px] shadow-[0_6px_20px_rgba(11,42,74,0.08)] cursor-pointer transition-colors duration-200"
            >
              <div className="w-[46px] h-[46px] rounded-[12px] bg-gradient-to-br from-[#E9FBFD] to-[#EAF4FB] flex items-center justify-center mb-[16px]">
                {f.icon}
              </div>
              <h4 className="text-[18px] font-semibold mb-[8px]">{f.title}</h4>
              <p className="text-[#43607A] text-[14.5px] m-0">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
