import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

function Highlight({ children, delay = 0, className = "" }) {
  return (
    <span className={`relative inline-block z-10 ${className}`}>
      <motion.span
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 0.45, delay, ease: [0.65, 0, 0.35, 1] }}
        className="absolute inset-0 bg-purple-500 rounded-sm"
      />
      <span className="relative text-black px-1.5 font-black inline-block">
        {children}
      </span>
    </span>
  );
}

function GiantTitle({ isVisible, className = "", children }) {
  return (
    <motion.h2
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={isVisible ? { opacity: 1, scale: 1, y: [0, 0, -4, 0] } : { opacity: 0, scale: 0.7, y: 30 }}
      transition={{
        opacity: { type: "spring", stiffness: 55, damping: 12, delay: 0.1 },
        scale: { type: "spring", stiffness: 55, damping: 12, delay: 0.1 },
        y: { duration: 4.5, delay: 1, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`font-cartoon uppercase text-white px-0 inline-block leading-[0.85] ${className}`}
    >
      {children}
    </motion.h2>
  );
}

function BackgroundGrid() {
  return (
    <div
      className="absolute -inset-[60%] z-0 pointer-events-none rotate-[-35deg] opacity-60
                 bg-[length:112px_112px] md:bg-[length:152px_152px]
                 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27112%27%20height=%27112%27%3E%3Crect%20x=%278%27%20y=%278%27%20width=%2796%27%20height=%2796%27%20rx=%2712%27%20fill=%27none%27%20stroke=%27%23a855f7%27%20stroke-opacity=%270.1%27%20stroke-width=%272%27%20stroke-dasharray=%276%204%27/%3E%3C/svg%3E')]
                 md:bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27152%27%20height=%27152%27%3E%3Crect%20x=%2712%27%20y=%2712%27%20width=%27128%27%20height=%27128%27%20rx=%2716%27%20fill=%27none%27%20stroke=%27%23a855f7%27%20stroke-opacity=%270.1%27%20stroke-width=%272%27%20stroke-dasharray=%276%204%27/%3E%3C/svg%3E')]"
    />
  );
}

function IntroOverlay({ startAnimation }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (startAnimation) {
      const show = setTimeout(() => setVisible(true), 60);
      return () => clearTimeout(show);
    }
  }, [startAnimation]);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none bg-[#080808]"
    >
      <div
        className="absolute -inset-[35%] rotate-[-35deg] opacity-60"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='112' height='112'%3E%3Crect x='8' y='8' width='96' height='96' rx='12' fill='none' stroke='%23a855f7' stroke-opacity='0.55' stroke-width='2' stroke-dasharray='7 5'/%3E%3C/svg%3E\")",
          backgroundSize: "112px 112px",
        }}
      />

      <motion.h2
        initial={{ opacity: 0, scale: 0.92, y: 10 }}
        animate={visible ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 10 }}
        transition={{ duration: 0.22, ease: [0.65, 0, 0.35, 1] }}
        className="relative z-10 font-cartoon uppercase text-white inline-block leading-[0.85] text-center
                   text-[18vw] sm:text-[12vw] md:text-[8vw] xl:text-[9vw]"
      >
        UN GRAND
        <br />
        <span className="bg-purple-500 text-black px-2 pb-1 md:px-0 md:pb-0">MERCI !</span>
      </motion.h2>
    </motion.div>
  );
}

export default function ThankYou({ sections, onNavigate }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setShowOverlay(false), 650);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  const projectsIndex = sections?.findIndex(s => s.id === 'projects');
  const contactIndex = sections?.findIndex(s => s.id === 'contact');

  const handleGoTo = (id) => {
    const idx = sections?.findIndex(s => s.id === id);
    if (idx !== undefined && idx !== -1 && onNavigate) {
      onNavigate(idx);
    }
  };

  return (
    <div ref={sectionRef} className="w-full h-full relative">
      
      {/* ============================ DESKTOP (Design centré & épuré, style About/Hero) ============================ */}
      <section className="hidden lg:flex relative w-full h-screen bg-[#080808] overflow-hidden font-cartoon text-white flex-col justify-center items-center text-center px-12 py-10">
        <AnimatePresence>{showOverlay && <IntroOverlay key="intro-thanks-d" startAnimation={isInView} />}</AnimatePresence>
        <BackgroundGrid />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={!showOverlay ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative z-10 max-w-4xl flex flex-col items-center"
        >
          <GiantTitle isVisible={!showOverlay} className="text-[7.9vw] mb-6">
            MERCI D'AVOIR<br />
            <span className="bg-purple-500 text-black px-3 pb-1">EXPLORÉ MON UNIVERS</span>
          </GiantTitle>

          <p className="font-cartoon text-[1.7vw] text-white/80 leading-relaxed uppercase tracking-wide max-w-2xl mb-2">
            Votre visite sur ce portfolio me touche énormément. J'espère que mon parcours et mes projets vous ont inspiré. Restons connectés !
          </p>

          <div className="flex items-center gap-6">
            {projectsIndex !== undefined && projectsIndex !== -1 && (
              <button
                type="button"
                onClick={() => handleGoTo('projects')}
                className="bg-purple-500 hover:bg-purple-400 text-black px-10 py-5 font-cartoon uppercase tracking-widest text-xl rounded-2xl transition-all duration-300 shadow-[0_8px_0_#000] hover:translate-y-[-2px] active:translate-y-[2px] font-black"
              >
                Voir mes projets
              </button>
            )}

            {contactIndex !== undefined && contactIndex !== -1 && (
              <button
                type="button"
                onClick={() => handleGoTo('contact')}
                className="bg-[#161616] hover:bg-[#222222] text-white border-2 border-white/20 px-10 py-5 font-cartoon uppercase tracking-widest text-xl rounded-2xl transition-all duration-300 shadow-[0_8px_0_#000] hover:translate-y-[-2px] active:translate-y-[2px] font-black"
              >
                Aller au contact
              </button>
            )}
          </div>
        </motion.div>

        {/* Logo en bas à droite depuis /logo.png */}
        <div className="absolute bottom-6 right-8 z-30 pointer-events-none">
          <img src="/logo.png" alt="Logo" className="w-20 h-20 object-contain drop-shadow-md" />
        </div>
      </section>

      {/* ============================ MOBILE ============================ */}
      <section className="flex lg:hidden relative w-full h-[100dvh] bg-[#080808] overflow-hidden font-cartoon text-white flex-col justify-center pt-16 px-6 pb-12">
        <AnimatePresence>{showOverlay && <IntroOverlay key="intro-thanks-m" startAnimation={isInView} />}</AnimatePresence>
        <BackgroundGrid />

        <motion.div
          initial={false}
          animate={{ opacity: showOverlay ? 0 : 1 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 flex flex-col justify-center h-full text-center items-center"
        >
          <GiantTitle isVisible={!showOverlay} className="text-[15vw] mb-4">
            MERCI D'AVOIR<br />
            <span className="bg-purple-500 text-black px-2 pb-1">EXPLORÉ MON UNIVERS</span>
          </GiantTitle>

          <p className="font-cartoon text-[5.5vw] text-white/80 leading-relaxed uppercase tracking-wide mb-8 max-w-md">
            Votre visite sur ce portfolio me touche énormément. J'espère que mon parcours et mes projets vous ont inspiré. Restons connectés !
          </p>

          <div className="flex flex-col gap-4 w-full max-w-xs">
            {projectsIndex !== undefined && projectsIndex !== -1 && (
              <button
                type="button"
                onClick={() => handleGoTo('projects')}
                className="w-full bg-purple-500 text-black py-4 font-cartoon uppercase tracking-widest text-lg rounded-2xl shadow-[0_6px_0_#000] font-black text-center"
              >
                Voir mes projets
              </button>
            )}

            {contactIndex !== undefined && contactIndex !== -1 && (
              <button
                type="button"
                onClick={() => handleGoTo('contact')}
                className="w-full bg-[#161616] text-white border-2 border-white/20 py-4 font-cartoon uppercase tracking-widest text-lg rounded-2xl shadow-[0_6px_0_#000] font-black text-center"
              >
                Aller au contact
              </button>
            )}
          </div>
        </motion.div>

        {/* Logo en bas à droite sur mobile depuis /logo.png */}
        <div className="absolute bottom-4 right-4 z-30 pointer-events-none">
          <img src="/logo.png" alt="Logo" className="w-12 h-12 object-contain drop-shadow-md" />
        </div>
      </section>

    </div>
  );
}