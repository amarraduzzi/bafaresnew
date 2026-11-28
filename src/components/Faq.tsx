import React from 'react';
import { Language } from '../types';
import { SEO } from '../seo/seo';

// Vragen zoals mensen ze in Google en ChatGPT typen. Op het geel, de draad van de zaak.
// Antwoorden staan altijd in de HTML (ook dichtgeklapt), dus Google leest ze.
export const Faq: React.FC<{ lang: Language }> = ({ lang }) => {
  const s = SEO[lang];
  return (
    <section id="faq" dir={lang === 'ar' ? 'rtl' : 'ltr'} className="bg-[#E5BE01] text-black py-20 sm:py-28 px-6 sm:px-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-black leading-[0.9] tracking-tight text-5xl sm:text-7xl">{s.faqTitle}</h2>
        <span className="block h-[5px] w-20 bg-black mt-6 mb-12" />

        <div className="border-t-[5px] border-black">
          {s.faq.map((f, i) => (
            <details key={f.q} className="group border-b-[3px] border-black" open={i === 0}>
              <summary className="flex items-start justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="font-black text-xl sm:text-2xl leading-snug">{f.q}</h3>
                <span
                  aria-hidden
                  className="shrink-0 grid place-items-center w-10 h-10 bg-black text-[#E5BE01] font-black text-2xl leading-none"
                >
                  <span className="block transition-transform duration-300 group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="pb-7 pe-16 text-lg leading-relaxed text-black/80">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
