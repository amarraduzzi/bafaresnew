import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Language } from '../types';
import { MENU_ITEMS } from '../data/menuData';
import { SEO } from '../seo/seo';
import tray from '../assets/images/sig-petitdej.webp';

const FORMULES = MENU_ITEMS.filter((m) => m.category === 'breakfast');
const MIN = Math.min(...FORMULES.map((m) => m.price));

// Het ontbijtbord van de zaak: genummerde regels, dikke lijnen, prijs rechts.
// Dit is ook de tekst waarop Google "petit-déjeuner Rabat" koppelt.
export const Breakfast: React.FC<{ lang: Language }> = ({ lang }) => {
  const s = SEO[lang].breakfast;
  const reduce = useReducedMotion();
  const name = (m: (typeof FORMULES)[number]) => (lang === 'ar' ? m.nameAr : lang === 'en' ? m.nameEn : m.nameFr);
  const desc = (m: (typeof FORMULES)[number]) => (lang === 'ar' ? m.descAr : lang === 'en' ? m.descEn : m.descFr);

  return (
    <section id="petit-dejeuner" dir={lang === 'ar' ? 'rtl' : 'ltr'} className="bg-[#F7F3EA] text-black py-20 sm:py-28 px-6 sm:px-12">
      <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <p className="inline-block bg-black text-[#E5BE01] font-black text-sm sm:text-base px-4 py-2">{s.kicker}</p>
          <h2 className="mt-6 font-black leading-[0.9] tracking-tight text-5xl sm:text-7xl">{s.title}</h2>
          <span className="block h-[5px] w-20 bg-black mt-6" />
          <p className="mt-8 text-lg sm:text-xl leading-relaxed text-black/75 max-w-md">{s.text}</p>

          <div className="relative mt-10 max-w-sm">
            <img
              src={tray}
              alt={s.title}
              loading="lazy"
              width={800}
              height={1071}
              className="w-full aspect-[4/5] object-cover border-[5px] border-black"
            />
            <div className="absolute -bottom-6 end-[-12px] bg-[#E5BE01] border-[4px] border-black px-5 py-3 text-center rotate-[-4deg]">
              <span className="block text-xs font-extrabold uppercase tracking-widest">{s.from}</span>
              <span className="block font-black text-4xl leading-none tabular-nums">
                {MIN} <span className="text-lg">{s.dh}</span>
              </span>
            </div>
          </div>
        </div>

        <ol className="border-t-[5px] border-black self-start">
          {FORMULES.map((m, i) => (
            <motion.li
              key={m.id}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: 'easeOut' }}
              className="grid grid-cols-[auto_1fr_auto] gap-x-4 sm:gap-x-6 items-baseline py-6 border-b-[3px] border-black"
            >
              <span className="font-black text-2xl sm:text-3xl text-black/25 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-black text-2xl sm:text-3xl leading-tight">{name(m)}</h3>
                {desc(m) && (
                  <p className="mt-2 text-base text-black/70 leading-snug">
                    <span className="font-bold text-black">{s.includes} </span>
                    {desc(m)}
                  </p>
                )}
              </div>
              <span className="font-black text-2xl sm:text-3xl tabular-nums whitespace-nowrap bg-[linear-gradient(transparent_62%,#E5BE01_62%)] px-1">
                {m.price} <span className="text-base">{s.dh}</span>
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};
