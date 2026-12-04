import { motion, useMotionValue, useSpring, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { forwardRef, useEffect, useRef, useState } from "react";
import { Hand, Smile } from "lucide-react";

function useRevealOnOverlap(plaqueRef, targetRef, mvX, mvY) {
  const [revealed, setRevealed] = useState(false);

  const check = () => {
    if (!plaqueRef.current || !targetRef.current) return;
    const p = plaqueRef.current.getBoundingClientRect();
    const t = targetRef.current.getBoundingClientRect();
    const overlap = !(
      t.left > p.right ||
      t.right < p.left ||
      t.top > p.bottom ||
      t.bottom < p.top
    );
    setRevealed(overlap);
  };

  useMotionValueEvent(mvX, "change", check);
  useMotionValueEvent(mvY, "change", check);

  useEffect(() => {
    check();
    const raf = requestAnimationFrame(check);
    const onResize = () => check();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return revealed;
}

const ROTATING_CARDS = [
  {
    key: "about",
    title: "Qui suis je ?",
    barColorClass: "bg-yellow-400",
    highlightClass: "bg-yellow-400",
    dotColor: "#facc15",
    frameColor: "#facc15",
    cta: { label: "More about me", targetId: "about" },
    teaser: "Développeur fullstack — frontend & design. 23 ans, Oran.",
    renderBody: () => (
      <div className="space-y-4">
        <p className="text-white uppercase font-light text-xl xl:text-3xl tracking-tight leading-snug">
          Je suis <Highlight highlightClass="bg-yellow-400" delay={0.08}>développeur fullstack</Highlight> spécialisé en
          frontend et design. J'ai <Highlight highlightClass="bg-yellow-400" delay={0.16}>23 ans</Highlight>, de{" "}
          <Highlight highlightClass="bg-yellow-400" delay={0.24}>Oran</Highlight>
        </p>
        <p className="text-white uppercase font-light text-lg xl:text-2xl tracking-tight leading-snug opacity-90">
          Je propulse vos idées en expériences visuelles radicales.
        </p>
      </div>
    ),
  },
  {
    key: "projets",
    title: "Mes projets ?",
    barColorClass: "bg-red-500",
    highlightClass: "bg-red-500",
    dotColor: "#ef4444",
    frameColor: "#ef4444",
    cta: { label: "Voir plus", targetId: "projects" },
    teaser: "Design immersif & défis techniques.",
    renderBody: () => (
      <p className="text-white uppercase font-light text-2xl xl:text-3xl tracking-tight leading-snug">
        Découvrez une sélection de mes réalisations alliant{" "}
        <Highlight highlightClass="bg-red-500" delay={0.08}>design immersif</Highlight> et{" "}
        <Highlight highlightClass="bg-red-500" delay={0.18}>défis techniques</Highlight>.
      </p>
    ),
  },
  {
    key: "parcours",
    title: "Mon parcours ?",
    barColorClass: "bg-green-500",
    highlightClass: "bg-green-500",
    dotColor: "#22c55e",
    frameColor: "#22c55e",
    cta: { label: "Explorer", targetId: "parcours" },
    teaser: "L'évolution de mes compétences dans le temps.",
    renderBody: () => (
      <p className="text-white uppercase font-light text-2xl xl:text-3xl tracking-tight leading-snug">
        L'évolution de <Highlight highlightClass="bg-green-500" delay={0.08}>mes compétences</Highlight> et de ma{" "}
        <Highlight highlightClass="bg-green-500" delay={0.18}>passion tech</Highlight> au fil des années.
      </p>
    ),
  },
  {
    key: "contact",
    title: "Contact ?",
    barColorClass: "bg-blue-500",
    highlightClass: "bg-blue-500",
    dotColor: "#3b82f6",
    frameColor: "#3b82f6",
    cta: { label: "Hire me", targetId: "contact" },
    teaser: "Mes coordonnées et mes réseaux sociaux",
    renderBody: () => (
      <p className="text-white uppercase font-light text-2xl xl:text-3xl tracking-tight leading-snug">
        Mes <Highlight highlightClass="bg-blue-500" delay={0.08}>coordonnées</Highlight> et mes{" "}
        <Highlight highlightClass="bg-blue-500" delay={0.18}>réseaux sociaux</Highlight> pour collaborer.
      </p>
    ),
  },
];

// ============================================================
// MOTIF DE PETITS CARRÉS EN OUTLINE — APPARITION PROGRESSIVE AU DÉBUT
// ============================================================
function TopRightOutlinePattern({ color = "#facc15" }) {
  const hex = color.replace("#", "");
  const bgUrl = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='112' height='112'%3E%3Crect x='8' y='8' width='96' height='96' rx='12' fill='none' stroke='%23${hex}' stroke-opacity='0.38' stroke-width='2' stroke-dasharray='6 4'/%3E%3C/svg%3E")`;

  return (
    <motion.div
      initial={{ clipPath: "polygon(100% 0%, 100% 0%, 100% 0%, 100% 0%)" }}
      animate={{ clipPath: "polygon(46% 0%, 100% 0%, 100% 100%, 74% 100%, 56% 52%)" }}
      transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 z-[5] pointer-events-none overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 0.95, scale: 1 }}
        transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="w-[150%] h-[150%] -top-[20%] -left-[10%] relative rotate-[-35deg] transition-colors duration-500"
        style={{
          backgroundImage: bgUrl,
          backgroundSize: "112px 112px",
        }}
      />
    </motion.div>
  );
}

// ============================================================
// TRANSITION INNOVANTE DE CARTE (COMIC SLAM & DIAGONAL SNAP)
// ============================================================
const cardTransitionVariants = {
  enter: {
    opacity: 0,
    scale: 0.9,
    rotate: -4.5,
    skewX: -4,
    y: 26,
  },
  rest: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    skewX: 0,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 220,
      damping: 19,
      mass: 0.85,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.93,
    rotate: 4,
    skewX: 4,
    y: -24,
    transition: {
      duration: 0.24,
      ease: [0.65, 0, 0.35, 1],
    },
  },
};

export default function Hero({ sections = [], onNavigate }) {
  const clamp = (value, max) => Math.max(-max, Math.min(max, value));

  const goToSection = (id) => {
    const idx = sections.findIndex((s) => s.id === id);
    if (idx !== -1 && typeof onNavigate === "function") onNavigate(idx);
  };

  // ============================================================
  // ROTATION AUTO (5s) + SCROLL + SWIPE SUR LA COLONNE DROITE DESKTOP
  // ============================================================
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRightHovered, setIsRightHovered] = useState(false);
  const wheelLockRef = useRef(false);
  const swipeStartRef = useRef(null);

  const cycleCard = (delta) => {
    setActiveIndex((prev) => (prev + delta + ROTATING_CARDS.length) % ROTATING_CARDS.length);
  };

  useEffect(() => {
    if (isRightHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ROTATING_CARDS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isRightHovered]);

  const handleRightWheel = (e) => {
    if (Math.abs(e.deltaY) < 12) return;
    e.preventDefault();
    if (wheelLockRef.current) return;
    wheelLockRef.current = true;
    cycleCard(e.deltaY > 0 ? 1 : -1);
    setTimeout(() => {
      wheelLockRef.current = false;
    }, 320);
  };

  const handleCardPointerDown = (e) => {
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleCardPointerUp = (e) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) >= Math.abs(dy)) {
      cycleCard(dx < 0 ? 1 : -1);
    } else if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) {
      cycleCard(dy < 0 ? 1 : -1);
    }
  };

  const activeCard = ROTATING_CARDS[activeIndex];

  const activeTextColor =
    activeCard.key === "about" ? "text-yellow-400" :
    activeCard.key === "projets" ? "text-red-500" :
    activeCard.key === "parcours" ? "text-green-500" : "text-blue-500";

  const activeOutlineColor = activeCard.frameColor;

  // ============================================================
  // PLAQUE QUI SUIT LE CURSEUR CONTRAINTE STRICTEMENT DANS LE RECTANGLE GAUCHE
  // ============================================================
  const rawPlaqueX = useMotionValue(0);
  const rawPlaqueY = useMotionValue(0);

  const plaqueX = useSpring(rawPlaqueX, { stiffness: 55, damping: 18, mass: 0.65 });
  const plaqueY = useSpring(rawPlaqueY, { stiffness: 55, damping: 18, mass: 0.65 });

  const leftBoxRef = useRef(null);
  const plaqueRef = useRef(null);
  const waveRef = useRef(null);
  const smileRef = useRef(null);
  const followEnabled = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      followEnabled.current = true;
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleDesktopMouseMove = (e) => {
    if (!followEnabled.current || !leftBoxRef.current || !plaqueRef.current) return;

    const boxRect = leftBoxRef.current.getBoundingClientRect();
    const plaqueRect = plaqueRef.current.getBoundingClientRect();

    const restCenterX = plaqueRect.left - plaqueX.get() + plaqueRect.width / 2;
    const restCenterY = plaqueRect.top - plaqueY.get() + plaqueRect.height / 2;

    const halfW = plaqueRect.width / 2 + 4;
    const halfH = plaqueRect.height / 2 + 4;

    const clampedCursorX = Math.max(boxRect.left + halfW, Math.min(boxRect.right - halfW, e.clientX));
    const clampedCursorY = Math.max(boxRect.top + halfH, Math.min(boxRect.bottom - halfH, e.clientY));

    rawPlaqueX.set(clampedCursorX - restCenterX);
    rawPlaqueY.set(clampedCursorY - restCenterY);
  };

  const waveRevealed = useRevealOnOverlap(plaqueRef, waveRef, plaqueX, plaqueY);
  const smileRevealed = useRevealOnOverlap(plaqueRef, smileRef, plaqueX, plaqueY);

  // ============================================================
  // PARALLAX TACTILE ET CONTRAINTES — MOBILE (Intact)
  // ============================================================
  const mobileSectionRef = useRef(null);
  const rawPlaqueXM = useMotionValue(0);
  const rawPlaqueYM = useMotionValue(0);

  const plaqueXM = useSpring(rawPlaqueXM, { stiffness: 45, damping: 14, mass: 0.6 });
  const plaqueYM = useSpring(rawPlaqueYM, { stiffness: 45, damping: 14, mass: 0.6 });

  const followEnabledM = useRef(false);
  const rafIdM = useRef(null);
  const pointerPosM = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      followEnabledM.current = true;
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  const handlePointerMoveMobile = (e) => {
    if (!followEnabledM.current || !mobileSectionRef.current) return;
    pointerPosM.current = { x: e.clientX, y: e.clientY };

    if (!rafIdM.current) {
      rafIdM.current = requestAnimationFrame(() => {
        rafIdM.current = null;
        if (!mobileSectionRef.current) return;
        const rect = mobileSectionRef.current.getBoundingClientRect();
        const dx = pointerPosM.current.x - rect.left - rect.width / 2;
        const dy = pointerPosM.current.y - rect.top - rect.height / 2;

        const maxX = rect.width * 0.24;
        const maxY = rect.height * 0.39;

        rawPlaqueXM.set(clamp(dx, maxX));
        rawPlaqueYM.set(clamp(dy, maxY));
      });
    }
  };

  const { scrollYProgress: scrollProgressM } = useScroll({
    target: mobileSectionRef,
    offset: ["start start", "end start"],
  });

  const plaqueTiltM = useTransform(scrollProgressM, [0, 1], [-6, -2]);

  const plaqueRefM = useRef(null);
  const waveRefM = useRef(null);
  const smileRefM = useRef(null);
  const waveRevealedM = useRevealOnOverlap(plaqueRefM, waveRefM, plaqueXM, plaqueYM);
  const smileRevealedM = useRevealOnOverlap(plaqueRefM, smileRefM, plaqueXM, plaqueYM);

  const mobileCardsData = {
    about: ROTATING_CARDS[0],
    projets: ROTATING_CARDS[1],
    parcours: ROTATING_CARDS[2],
  };

  const ctaVariants = {
    rest: { opacity: 0, y: 16, scale: 0.94, pointerEvents: "none" },
    hover: { opacity: 1, y: 0, scale: 1, pointerEvents: "auto" },
  };

  return (
    <>
      {/* ============================================================
          ============   VERSION DESKTOP (>= lg)   ====================
          ============================================================ */}
      <section
        onMouseMove={handleDesktopMouseMove}
        className="hidden lg:grid lg:grid-cols-12 isolate relative w-full h-screen bg-[#080808] overflow-hidden font-cartoon text-white select-none items-end px-3"
      >
        {/* Motif de carrés en outline sur la zone inclinée (XXX + carte), inversable par la plaque */}
        <TopRightOutlinePattern color={activeOutlineColor} />

        {/* ---------- COLONNE GAUCHE (Textes alignés à gauche + gap de 2) ---------- */}
        <div
          ref={leftBoxRef}
          className="lg:col-span-7 xl:col-span-8 relative h-[86vh] flex flex-col justify-center items-start text-center  px-6 py-4 z-10 overflow-visible"
        >
          {/* Plaque contrainte strictement à l'intérieur de ce rectangle */}
          <motion.div
            ref={plaqueRef}
            style={{ x: plaqueX, y: plaqueY, rotate: -6 }}
            initial={{ opacity: 0, scale: 0.35 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 65, damping: 14, delay: 0.5 }}
            className="absolute z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[135px] xl:w-[250px] xl:h-[190px] bg-white rounded-[18px] mix-blend-difference pointer-events-none"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center justify-center gap-8 text-5xl xl:text-7xl tracking-tight uppercase text-white"
          >
            <span>Bonjour je suis</span>
            <RevealWave
              ref={waveRef}
              revealed={waveRevealed}
              className="w-11 h-11 xl:w-20 xl:h-20 shrink-0"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: [0, 0, -5, 0] }}
            transition={{
              opacity: { type: "spring", stiffness: 55, damping: 13, delay: 0.15 },
              scale: { type: "spring", stiffness: 55, damping: 13, delay: 0.15 },
              y: { duration: 5, delay: 1, repeat: Infinity, ease: "easeInOut" },
            }}
            className="font-cartoon uppercase tracking-tight text-white text-[10vw] xl:text-[18vw] leading-[0.86] tracking-[-0.02em]"
          >
            Moundir
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="inline-flex items-center justify-center gap-5">
              <p
                className="text-xl xl:text-6xl tracking-wide uppercase text-transparent leading-tight"
                style={{ WebkitTextStroke: "1px #ffffff", textStroke: "1px #ffffff" }}
              >
                bienvenue dans mon portfolio
              </p>
            </div>

            <p className="text-white/80 text-sm xl:text-lg uppercase tracking-wider font-cartoon mt-2">
              Explore mon univers interactif ! Utilise la flèche <span className={`${activeTextColor} font-bold`}>↓</span> <br />ou navigue via la <span className={`${activeTextColor} font-bold`}>Navbar</span> pour découvrir mes sections.
            </p>
          </motion.div>
        </div>

        {/* ---------- COLONNE DROITE : CARTE COMPLÈTE ---------- */}
        <div
          onWheel={handleRightWheel}
          onPointerDown={handleCardPointerDown}
          onPointerUp={handleCardPointerUp}
          onMouseEnter={() => setIsRightHovered(true)}
          onMouseLeave={() => setIsRightHovered(false)}
          className="lg:col-span-5 xl:col-span-4 relative h-full flex flex-col items-start justify-center pl-2 pr-10 xl:pr-12 pt-14 pb-5 z-20 cursor-grab active:cursor-grabbing"
        >
          <div className="relative z-10 w-full max-w-[350px] xl:max-w-[365px] h-[78vh] max-h-[640px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCard.key}
                initial="enter"
                whileHover="hover"
                animate="rest"
                exit="exit"
                variants={cardTransitionVariants}
                className="relative w-full h-full flex flex-col items-center justify-center px-6 py-8 bg-[#0c0c0c] text-center rounded-[28px]"
              >
                {/* Flash d'accentuation coloré à l'entrée de la carte */}
                <motion.span
                  key={`flash-${activeCard.key}`}
                  initial={{ opacity: 0.42, scale: 1.02 }}
                  animate={{ opacity: 0, scale: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ backgroundColor: activeCard.frameColor }}
                  className="pointer-events-none absolute inset-0 rounded-[28px] z-10"
                />

                <AnimatedFrame hoverColor={activeCard.frameColor} />

                <div className="absolute -inset-2 overflow-hidden rounded-[4px] pointer-events-none z-10">
                  <div className="absolute w-[260%] h-[260%] top-[-80%] left-[-80%] rotate-[-35deg] flex flex-col">
                    <motion.div variants={barOuterTop} className={`w-full h-[25%] ${activeCard.barColorClass} origin-top`} />
                    <motion.div variants={barInnerTop} className={`w-full h-[25%] ${activeCard.barColorClass} origin-top`} />
                    <motion.div variants={barInnerBottom} className={`w-full h-[25%] ${activeCard.barColorClass} origin-bottom`} />
                    <motion.div variants={barOuterBottom} className={`w-full h-[25%] ${activeCard.barColorClass} origin-bottom`} />
                  </div>
                </div>

                <motion.div variants={contentBlurVariants} className="relative z-0 flex flex-col items-center justify-center w-full text-center space-y-5 pb-12">
                  <h2 className="text-6xl xl:text-7xl uppercase leading-none text-white tracking-tight">
                    {activeCard.title}
                  </h2>
                  <div className="w-full px-1">{activeCard.renderBody()}</div>
                </motion.div>

                <motion.button
                  type="button"
                  onClick={() => goToSection(activeCard.cta.targetId)}
                  variants={ctaVariants}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  style={{ borderColor: "#000000" }}
                  className="group absolute bottom-5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2.5 overflow-hidden rounded-[12px] border-[3px] border-black bg-[#0c0c0c] px-7 py-2.5 uppercase tracking-tight text-white text-lg xl:text-xl font-bold whitespace-nowrap shadow-xl"
                >
                  <span className={`absolute inset-0 ${activeCard.barColorClass} -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out`} />
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
                    {activeCard.cta.label}
                  </span>
                  <span className="relative z-10 transition-all duration-300 group-hover:text-black group-hover:translate-x-1">
                    ?
                  </span>
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-10 mt-4 w-full max-w-[350px] xl:max-w-[365px] flex items-center justify-center gap-3">
            {ROTATING_CARDS.map((card, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={card.key}
                  type="button"
                  aria-label={card.title}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    backgroundColor: isActive ? card.dotColor : "#ffffff",
                    boxShadow: isActive ? `0 0 12px ${card.dotColor}` : "none",
                  }}
                  className={`rounded-full transition-all duration-1000 cursor-pointer ${
                    isActive ? "w-4 h-4 scale-110 opacity-100" : "w-2.5 h-2.5 opacity-40 hover:opacity-75"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          ================   VERSION MOBILE / TABLETTE (< lg)   ========
          ============================================================ */}
      <section
        ref={mobileSectionRef}
        onPointerMove={handlePointerMoveMobile}
        onPointerDown={handlePointerMoveMobile}
        style={{ touchAction: "pan-y" }}
        className="flex lg:hidden relative w-full h-[100dvh] bg-[#080808] flex-col p-3 sm:p-5 md:p-6 gap-0.5 sm:gap-1 md:gap-1.5 font-cartoon text-white overflow-hidden"
      >
        <div className="absolute w-[400px] h-[400px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none z-0 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />

        <motion.div
          ref={plaqueRefM}
          style={{ x: plaqueXM, y: plaqueYM, rotate: plaqueTiltM }}
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 65, damping: 14, delay: 0.5 }}
          className="absolute z-20 top-[39%] left-[24%] w-[52%] h-[22%] bg-white rounded-[18px] mix-blend-difference pointer-events-none"
        />

        {/* ---------- ROW 1 ---------- */}
        <div className="relative z-10 flex w-full gap-2 sm:gap-3" style={{ flex: "0 0 14%" }}>
          <div className="w-[45%] flex flex-col justify-center items-start pl-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0 }}
              className="mt-14 text-[11.5vw] sm:text-[6.8vw] md:text-[5vw] leading-[0.88] font-black tracking-tight uppercase opacity-95 text-left flex flex-col items-start"
            >
              <span>Bonjour</span>
              <span className="flex items-center gap-2">
                je suis
                <RevealWave
                  ref={waveRefM}
                  revealed={waveRevealedM}
                  className="w-[12vw] h-[12vw] sm:w-[3.5vw] sm:h-[3.5vw] md:w-[2.5vw] md:h-[2.5vw]"
                />
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 0.5, ease: "easeOut" }}
            className="w-[48%] h-full"
          >
            <MobileCard cardData={mobileCardsData.projets} onCtaClick={() => goToSection(mobileCardsData.projets.cta.targetId)} revealContent="DÉCOUVREZ UNE SÉLECTION DE MES RÉALISATIONS ALLIANT DESIGN IMMERSIF ET DÉFIS TECHNIQUES.">
              <span className="block font-cartoon uppercase tracking-tight text-white text-[8vw] sm:text-[4.5vw] md:text-[3.5vw] leading-none text-center mb-1">
                Mes
                <br />
                projets ?
              </span>
              <span className="block mt-1 text-[3.2vw] sm:text-[2vw] md:text-[1.4vw] font-light uppercase tracking-tight text-white text-center leading-snug px-2">
                {mobileCardsData.projets.teaser}
              </span>
            </MobileCard>
          </motion.div>
        </div>

        {/* ---------- ROW 2 ---------- */}
        <div className="relative z-10 flex items-center justify-center w-full" style={{ flex: "0 0 40%" }}>
          <motion.h1
            initial={{ opacity: 0, scale: 0.75, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: [0, 0, -4, 0] }}
            transition={{
              opacity: { type: "spring", stiffness: 50, damping: 12, delay: 0.5 },
              scale: { type: "spring", stiffness: 50, damping: 12, delay: 0.5 },
              y: { duration: 5, delay: 1.3, repeat: Infinity, ease: "easeInOut" },
            }}
            className="font-cartoon tracking-tight uppercase text-white text-center leading-[0.8] text-[38vw] sm:text-[20vw] md:text-[17vw]"
          >
            Moun
            <br />
            <span className="inline-flex items-center justify-center gap-2">
              <RevealSmile ref={smileRefM} revealed={smileRevealedM} className="w-[0.75em] h-[0.75em]" />
              dir
            </span>
          </motion.h1>
        </div>

        {/* ---------- ROW 3 ---------- */}
        <div className="relative z-10 flex w-full gap-2 sm:gap-3 flex-1 min-h-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.5, ease: "easeOut" }}
            className="w-[58%] h-full"
          >
            <MobileCard
              cardData={mobileCardsData.about}
              revealContent="Je propulse vos idées en expériences visuelles radicales."
              onCtaClick={() => goToSection(mobileCardsData.about.cta.targetId)}
            >
              <div className="flex flex-col items-center justify-center text-center w-full h-full px-1">
                <span className="block font-cartoon uppercase tracking-tight text-white text-[10vw] sm:text-[6vw] md:text-[4vw] leading-none mb-3">
                  qui suis je ?
                </span>
                <span className="block text-[5.8vw] sm:text-[3vw] md:text-[2vw] font-light uppercase tracking-tight text-white leading-tight px-1 text-center">
                  Je suis <MiniHighlight delay={1.8}>développeur fullstack</MiniHighlight> de{" "}
                  <MiniHighlight delay={1.95}>23 ans</MiniHighlight>, habite à{" "}
                  <MiniHighlight delay={2.1}>Oran</MiniHighlight>
                </span>
              </div>
            </MobileCard>
          </motion.div>

          <div className="w-[42%] h-full flex flex-col gap-2 sm:gap-3">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 50, damping: 15, delay: 1.1 }}
              className="flex-[0.55] flex flex-col items-center justify-center text-center"
            >
              <span
                className="text-[9.6vw] sm:text-[3.4vw] md:text-[2.2vw] leading-[1.05] tracking-tight uppercase text-transparent"
                style={{ WebkitTextStroke: "1px #ffffff", textStroke: "1px #ffffff" }}
              >
                bienvenue
                <br />
                dans mon
                <br />
                portfolio
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.1, duration: 0.5, ease: "easeOut" }}
              className="flex-1 min-h-0"
            >
              <MobileCard cardData={mobileCardsData.parcours} onCtaClick={() => goToSection(mobileCardsData.parcours.cta.targetId)} revealContent="L'ÉVOLUTION DE MES COMPÉTENCES ET DE MA PASSION POUR LA TECH AU FIL DES ANNÉES.">
                <span className="block font-cartoon uppercase tracking-tight text-white text-[7.5vw] sm:text-[4.2vw] md:text-[3.2vw] leading-none text-center mb-1">
                  parcours ?
                </span>
                <span className="block mt-1 text-[3vw] sm:text-[1.9vw] md:text-[1.3vw] font-light uppercase tracking-tight text-white text-center leading-snug px-2">
                  {mobileCardsData.parcours.teaser}
                </span>
              </MobileCard>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

// ============================================================
// STABILO DESKTOP (Sans padding gauche/droite)
// ============================================================
function Highlight({ children, delay = 0, highlightClass = "bg-yellow-400" }) {
  return (
    <span className="relative inline-block z-30">
      <motion.span
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 0.45, delay, ease: [0.65, 0, 0.35, 1] }}
        className={`absolute inset-0 ${highlightClass}`}
      />
      <span className="relative text-black px-0 font-black tracking-normal inline-block">
        {children}
      </span>
    </span>
  );
}

// ============================================================
// EMOJIS "TROUVAILLE"
// ============================================================
const RevealWave = forwardRef(function RevealWave({ revealed, className = "", color = "#ffffff" }, ref) {
  return (
    <motion.span
      ref={ref}
      animate={{
        opacity: revealed ? 1 : 0,
        scale: revealed ? 1 : 0.5,
        rotate: revealed ? [0, 18, -10, 16, 0] : 0,
      }}
      transition={{
        opacity: { duration: 0.25 },
        scale: { duration: 0.25, type: "spring", stiffness: 300, damping: 18 },
        rotate: revealed
          ? { duration: 1.3, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" }
          : { duration: 0 },
      }}
      style={{ transformOrigin: "70% 75%" }}
      className={`inline-block ${className}`}
    >
      <Hand className="w-full h-full" stroke={color} fill="none" strokeWidth={2.2} />
    </motion.span>
  );
});

const RevealSmile = forwardRef(function RevealSmile({ revealed, className = "", color = "#ffffff" }, ref) {
  return (
    <motion.span
      ref={ref}
      animate={{ opacity: revealed ? 1 : 0, scale: revealed ? 1 : 0.5 }}
      transition={{ duration: 0.25, type: "spring", stiffness: 300, damping: 18 }}
      className={`inline-block ${className}`}
    >
      <Smile className="w-full h-full" stroke={color} fill="none" strokeWidth={2.2} />
    </motion.span>
  );
});

// ============================================================
// COMPOSANTS SUPPORTS DESKTOP
// ============================================================
const barOuterTop = { rest: { scaleY: 0 }, hover: { scaleY: 1, transition: { duration: 0.45, ease: "easeInOut", delay: 0 } } };
const barOuterBottom = { rest: { scaleY: 0 }, hover: { scaleY: 1, transition: { duration: 0.45, ease: "easeInOut", delay: 0 } } };
const barInnerTop = { rest: { scaleY: 0 }, hover: { scaleY: 1, transition: { duration: 0.45, ease: "easeInOut", delay: 0.3 } } };
const barInnerBottom = { rest: { scaleY: 0 }, hover: { scaleY: 1, transition: { duration: 0.45, ease: "easeInOut", delay: 0.3 } } };
const contentBlurVariants = {
  rest: { filter: "blur(0px)", transition: { duration: 0.4 } },
  hover: { filter: "blur(6px)", transition: { duration: 0.4, delay: 0.1 } },
};
function AnimatedFrame({ hoverColor = "#ffffff" }) {
  const frameVariants = {
    rest: { stroke: "#ffffff", opacity: 0.85, transition: { duration: 0.3 } },
    hover: { stroke: hoverColor, opacity: 1, transition: { duration: 0.3 } },
  };
  return (
    <svg className="absolute -inset-2 w-[calc(100%+1rem)] h-[calc(100%+1rem)] pointer-events-none z-20" viewBox="0 0 100 100" preserveAspectRatio="none">
      <motion.rect x="0.5" y="0.5" width="99" height="99" rx="2" fill="none" strokeWidth="1.2" strokeDasharray="6 4" variants={frameVariants} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

// ============================================================
// MINI STABILO MOBILE
// ============================================================
function MiniHighlight({ children, delay = 0 }) {
  return (
    <span className="relative inline-block z-30">
      <motion.span
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 0.4, delay, ease: [0.65, 0, 0.35, 1] }}
        className="absolute inset-0 bg-yellow-400"
      />
      <span className="relative text-black px-1 font-black tracking-normal inline-block">
        {children}
      </span>
    </span>
  );
}

// ============================================================
// CARTE MOBILE (Séparation Tap vs Swipe pour éviter les faux clics lors du scroll)
// ============================================================
function MobileCard({ cardData, children, revealContent, topTitle, centerBody, onCtaClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const touchStartRef = useRef({ x: 0, y: 0 });

  const handleTouchStart = (e) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    const t = e.changedTouches[0];
    const dx = Math.abs(t.clientX - touchStartRef.current.x);
    const dy = Math.abs(t.clientY - touchStartRef.current.y);

    if (dx < 10 && dy < 10) {
      setIsOpen((v) => !v);
    }
  };

  return (
    <motion.div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={() => {
        if (!("ontouchstart" in window)) {
          setIsOpen((v) => !v);
        }
      }}
      whileTap={{ scale: 0.96 }}
      animate={{ borderColor: isOpen ? cardData.frameColor : "rgba(255,255,255,0.55)" }}
      transition={{ duration: 0.3 }}
      style={{ borderStyle: "dashed", borderWidth: "1.5px" }}
      className="relative w-full h-full text-left overflow-hidden rounded-[14px] bg-[#0c0c0c] flex flex-col justify-center items-center cursor-pointer select-none"
    >
      <div className="absolute -inset-2 overflow-hidden rounded-[4px] pointer-events-none z-0">
        <div className="absolute w-[260%] h-[260%] top-[-80%] left-[-80%] rotate-[-35deg] flex flex-col">
          <motion.div animate={{ scaleY: isOpen ? 1 : 0 }} transition={{ duration: 0.45, ease: "easeInOut" }} className={`w-full h-[25%] ${cardData.barColorClass} origin-top`} />
          <motion.div animate={{ scaleY: isOpen ? 1 : 0 }} transition={{ duration: 0.45, delay: 0.1, ease: "easeInOut" }} className={`w-full h-[25%] ${cardData.barColorClass} origin-top`} />
          <motion.div animate={{ scaleY: isOpen ? 1 : 0 }} transition={{ duration: 0.45, delay: 0.1, ease: "easeInOut" }} className={`w-full h-[25%] ${cardData.barColorClass} origin-bottom`} />
          <motion.div animate={{ scaleY: isOpen ? 1 : 0 }} transition={{ duration: 0.45, ease: "easeInOut" }} className={`w-full h-[25%] ${cardData.barColorClass} origin-bottom`} />
        </div>
      </div>

      {!isOpen && (
        <div className="absolute top-1.5 right-1.5 z-20 rounded-md border border-white/10 bg-white/10 backdrop-blur-md px-2 py-1 text-[2.6vw] sm:text-[1.3vw] md:text-[0.85vw] uppercase tracking-wider text-white/90">
          Appuyer
        </div>
      )}

      <motion.div
        animate={{ filter: isOpen ? "blur(6px)" : "blur(0px)", opacity: isOpen ? 0.25 : 1 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 flex flex-col w-full h-full p-2"
      >
        {topTitle ? (
          <>
            <div className="w-full text-center pt-1">{topTitle}</div>
            <div className="flex-1 flex items-center justify-center w-full">{centerBody}</div>
          </>
        ) : centerBody ? (
          <div className="w-full h-full flex flex-col items-center justify-center">{centerBody}</div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center">{children}</div>
        )}
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, delay: 0.15 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center p-3 text-center"
          >
            <div className="text-[3.2vw] sm:text-[1.9vw] md:text-[1.3vw] leading-tight uppercase text-white font-medium drop-shadow-md line-clamp-4 mb-2">
              {revealContent ?? cardData.content}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCtaClick?.();
              }}
              className="mt-2 group relative inline-flex items-center gap-1 overflow-hidden rounded-[8px] border border-transparent bg-white px-4 py-2 uppercase tracking-tight text-black text-[3.6vw] sm:text-[1.5vw] md:text-[1.0vw] font-bold shadow-md"
            >
              <span className="relative z-10">{cardData.cta.label}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}