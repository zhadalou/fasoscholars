"use client";

import Link from "next/link";
import Image from 'next/image';

import { useEffect, useRef, useState } from "react";
import { 
  ArrowRight, BookOpen, Trophy, Users, Globe, 
  Mail, Linkedin, Facebook, MessageCircle, Sparkles, ArrowUpRight
} from "lucide-react";
// --- COMPOSANT D'ANIMATION (Fluide, lent et majestueux) ---
function Reveal({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(40px)",
        transition: `all 1s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`
      }}
    >
      {children}
    </div>
  );
}

// --- PAGE PRINCIPALE ---
export default function LightEliteHomePage() {
  const activities = [
    { title: "Orientations académiques", icon: <BookOpen size={28} />, desc: "Webinaires interactifs et rencontres avec des experts pour définir une trajectoire d'excellence." },
    { title: " Olymiades de Mathématique", icon: <Trophy size={28} />, desc: "Des compétitions d'élite conçues pour forger et révéler les meilleurs esprits." },
    { title: "Mentorat ", icon: <Users size={28} />, desc: "L'accompagnement exclusif des lycéens par des aînés aux parcours académiques inspirants." },
    { title: "Bourses", icon: <Globe size={28} />, desc: "Un accès centralisé et privilégié aux opportunités de bourses mondiales les plus prestigieuses." },
  ];

  const founders = [
    { name: "ZOUBA Hadalou" },
    { name: "DIBLONI Sami Othniel" },
    { name: "DIANDA Abdoul Fataph" },
    { name: "SEDOGO Mouhaz Faouzou" },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 font-sans selection:bg-sky-100 selection:text-sky-900 overflow-hidden relative">
      
      {/* --- ANIMATIONS CSS GLOBALES --- */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee { animation: marquee 30s linear infinite; }
      `}</style>

      {/* --- BACKGROUND SUBTIL (Grille claire) --- */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.04] pointer-events-none z-0"></div>

      {/* --- NAVBAR --- */}
      <nav className="relative z-50 w-full px-6 py-6 max-w-7xl mx-auto flex justify-between items-center bg-transparent">
        <div className="font-extrabold tracking-widest uppercase text-slate-900 flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full bg-sky-700"></div>
          <Image
          src='/images/logo.jpeg'
          width={150}
          height={150}
          alt="Faso scholar log"
          ></Image>
        </div>
        <Link href="/data" className="group px-6 py-2.5 rounded-full bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all text-sm font-semibold text-slate-700 flex items-center gap-2">
          Accéder au Bourses  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </nav>

      {/* --- HERO SECTION : IMPACT ET CLARTÉ --- */}
      <section className="relative z-10 pt-20 pb-32 px-6 flex flex-col items-center justify-center min-h-[85vh] text-center max-w-5xl mx-auto">
     
        
        <Reveal delay={100}>
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[8rem] font-extrabold tracking-tighter text-slate-900 leading-[0.9] mb-8">
            FASO <br/>
            <span className="text-sky-700">Scholars.</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="text-lg md:text-2xl text-slate-500 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
            Faso Scholars fait la promotion des STIM ( Sciences,Technologies, Ingénierie et Mathématiques)et de l’excellence académique!.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
            <Link href="/data" className="group flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-sky-700 transition-all shadow-lg hover:shadow-xl">
              Accéder aux Bourses disponibles<ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
            <a href="#reseau" className="flex items-center justify-center px-8 py-4 bg-white text-slate-700 font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all">
              Découvrir la communauté
            </a>
          </div>
        </Reveal>
      </section>

      {/* --- BANDEAU DÉFILANT (rouge) --- */}
      <div className="relative z-10 w-full py-8 bg-sky-700 overflow-hidden flex whitespace-nowrap">
        <div className="animate-marquee flex gap-12 items-center text-white font-black text-2xl tracking-widest uppercase opacity-90">
          <span>Sciences</span><span className="text-sky-700">•</span>
          <span>Technologies</span><span className="text-sky-700">•</span>
          <span>Ingeniérie</span><span className="text-sky-700">•</span>
          <span>Mathématiques</span><span className="text-sky-700">•</span>
          <span>Excellence</span><span className="text-sky-700">•</span>
          {/* Duplication pour l'effet infini */}
          <span>Sciences</span><span className="text-sky-700">•</span>
          <span>Technologies</span><span className="text-sky-700">•</span>
          <span>Ingeniérie</span><span className="text-sky-700">•</span>
          <span>Mathématiques</span><span className="text-sky-700">•</span>
          <span>Excellence</span><span className="text-sky-700">•</span>
        </div>
      </div>

      {/* --- PILIERS (Cartes Éditoriales Épurées) --- */}
      <section className="relative z-10 py-32 px-6 max-w-7xl mx-auto">
        <Reveal>
          <div className="mb-20 md:flex justify-between items-end">
            <div>
              <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">Nos activités.</h2>
            </div>
            <p className="text-slate-500 max-w-sm mt-6 md:mt-0 font-light text-lg">
              Votre boussole vers l'excellence académique.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {activities.map((act, i) => (
            <Reveal delay={i * 100} key={i}>
              <div className="group p-10 h-full flex flex-col justify-between bg-white border border-slate-200 rounded-3xl hover:border-slate-300 hover:shadow-xl transition-all duration-500">
                <div>
                  <div className="h-14 w-14 mb-8 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-sky-700 group-hover:bg-sky-700 group-hover:text-white transition-colors duration-500">
                    {act.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{act.title}</h3>
                  <p className="text-slate-500 text-lg leading-relaxed">{act.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>



      {/* --- RÉSEAUX & CONTACT (Le Bloc Premium) --- */}
      <section id="reseau" className="relative z-10 py-32 px-6 max-w-7xl mx-auto">
        <div className="rounded-[3rem] p-8 md:p-16 bg-slate-700 text-white overflow-hidden relative shadow-2xl">
          {/* Motif discret intérieur */}
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
            <Globe size={400} strokeWidth={0.5} />
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <Reveal>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Rejoignez <br/>la communauté Faso Scholars</h2>
                <p className="text-lg text-slate-400 mb-10 max-w-md font-light leading-relaxed">
                  .
                </p>
                <a href="mailto:fasoscholars@gmail.com" className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors font-medium border border-white/5">
                  <Mail size={20} /> fasoscholars@gmail.com
                </a>
              </Reveal>
            </div>
            
            <div className="flex flex-col gap-4 justify-center">
             

              <Reveal delay={400}>
                <div className="flex gap-4 mt-6">
                  <a href="https://www.linkedin.com/company/faso-scholars/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl  border border-white/10  text-white bg-sky-700 transition-all">
                    <Linkedin size={24} />
                  </a>
                  <a href="https://www.facebook.com/share/14UWt5xSgHx/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl  border border-white/10  text-white bg-sky-700 transition-all">
                    <Facebook size={24} />
                  </a>
                  <a href="https://whatsapp.com/channel/0029Vb7dQ4IIHphIlIMlHA3R" target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl  border border-white/10 text-slate-400 text-white bg-green-300/50 transition-all">
                    <span className="text-lg">Wa</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* --- COORDINATION : Minimalisme --- */}
      <section className="relative z-10 py-32 px-6 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-slate-400 mb-16 text-center">Membre de la Coordination</h2>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {founders.map((founder, i) => (
              <Reveal delay={i * 100} key={i}>
                <div className="group p-8 border-l-2 border-slate-100 hover:border-sky-600 transition-colors duration-500 bg-slate-50 hover:bg-white hover:shadow-md cursor-default">
                  <h3 className="text-xl font-bold text-slate-900 tracking-wide group-hover:text-sky-700 transition-colors duration-500">{founder.name}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      
      {/* --- FOOTER ÉPURÉ --- */}
      <footer className="relative z-10 py-10 text-center border-t border-slate-200 bg-white">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
          L'Excellence comme standard // © 2026 Faso Scholars
        </p>
      </footer>
    </div>
  );
}