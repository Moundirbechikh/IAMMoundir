import {
  motion,
  useInView,
  AnimatePresence,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { GraduationCap, ChevronUp, ChevronDown } from "lucide-react";

function Highlight({ children, delay = 0, className = "" }) {
  return (
    <span className={`relative inline-block z-10 ${className}`}>
      <motion.span
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 0.45, delay, ease: [0.65, 0, 0.35, 1] }}
        className="absolute -inset-x-0.5 inset-y-[1px] bg-yellow-400"
      />
      <span className="relative text-black px-0 font-black inline-block leading-none">
        {children}
      </span>
    </span>
  );
}

function GiantName({ isVisible, className = "" }) {
  return (
    <motion.h2
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={
        isVisible
          ? { opacity: 1, scale: 1, y: [0, 0, -4, 0] }
          : { opacity: 0, scale: 0.7, y: 30 }
      }
      transition={{
        opacity: { type: "spring", stiffness: 55, damping: 12, delay: 0.1 },
        scale: { type: "spring", stiffness: 55, damping: 12, delay: 0.1 },
        y: { duration: 4.5, delay: 1, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`font-cartoon uppercase text-white px-0 inline-block leading-[0.85] ${className}`}
    >
      Moundir
    </motion.h2>
  );
}

// ============================================================
// BLOC TEXTE GAUCHE DESKTOP — PLUS GRAND, PLUS ÉTOFFÉ, SECTIONS CLÉS
// ============================================================
function DesktopBioBlock({ isVisible }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full max-w-[82%] flex flex-col items-center text-center gap-2"
    >
      <p className="text-2xl lg:text-3xl xl:text-[2.5vw] leading-[1.22] tracking-tight text-white/95 normal-case">
        <Highlight delay={0.25}>Développeur Full Stack</Highlight> orienté{" "}
        <span className="text-yellow-400 font-black uppercase">frontend & design</span>, je conçois des{" "}
        <Highlight delay={0.45}>interfaces vivantes</Highlight>, des architectures rapides et des produits web complets — 23 ans · Oran · Master 2 SITW · fuseau{" "}
        <Highlight delay={0.65}>GMT+1 (UTC+1)</Highlight>.
      </p>

      <p className="text-base lg:text-lg xl:text-[1.05vw] leading-snug text-white/75 normal-case max-w-[88%]">
        Explore la suite pour découvrir mes <span className="text-yellow-400 font-bold">projets</span>, mon{" "}
        <span className="text-yellow-400 font-bold">parcours</span> et mes <span className="text-yellow-400 font-bold">coordonnées</span> afin de lancer une collaboration.
      </p>
    </motion.div>
  );
}
function DesktopBioBlockPhone({ isVisible }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full max-w-[82%] flex flex-col items-center text-center gap-2"
    >
      <p className="text-[7vw] lg:text-3xl xl:text-[2.5vw] leading-[1.22] tracking-tight text-white/95 normal-case">
        <Highlight delay={0.25}>Développeur Full Stack</Highlight> orienté{" "}
        <span className="text-yellow-400 font-black uppercase">frontend & design </span>,23 ans · Oran · Master 2 SITW · fuseau{" "}
        <Highlight delay={0.65}>GMT+1 (UTC+1)</Highlight>.
      </p>

    </motion.div>
  );
}

function IntroParagraphMobile({ isVisible, className = "" }) {
  const fade = {
    hidden: { opacity: 0, y: 8 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, delay: isVisible ? 0.1 + i * 0.1 : 0, ease: [0.65, 0, 0.35, 1] },
    }),
  };

  return (
    <p className={className}>
      <motion.span custom={0} initial="hidden" animate={isVisible ? "visible" : "hidden"} variants={fade} className="inline-block mr-1">
        <Highlight delay={0.3}>développeur Full Stack.</Highlight>
      </motion.span>
      <motion.span custom={1} initial="hidden" animate={isVisible ? "visible" : "hidden"} variants={fade} className="inline-block mr-1 mt-1">
        Je transforme vos idées en
      </motion.span>
      <motion.span custom={2} initial="hidden" animate={isVisible ? "visible" : "hidden"} variants={fade} className="inline-block mr-1 mt-1">
        <Highlight delay={0.6}>applications web</Highlight> modernes, fluides et performantes.
      </motion.span>
      <motion.span custom={3} initial="hidden" animate={isVisible ? "visible" : "hidden"} variants={fade} className="inline-block mr-1 mt-1">
        De la conception d'interfaces intuitives à l'architecture backend robuste,
      </motion.span>
      <motion.span custom={4} initial="hidden" animate={isVisible ? "visible" : "hidden"} variants={fade} className="inline-block mt-1">
        je crée des expériences numériques <Highlight delay={0.9}>immersives</Highlight> de bout en bout.
      </motion.span>
    </p>
  );
}

const smallIntro = "Je suis";

const techs = [
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/white", color: "#F7DF1E" },
  { name: "React", icon: "https://cdn.simpleicons.org/react/white", color: "#61DAFB" },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/white", color: "#339933" },
  { name: "Python", icon: "https://cdn.simpleicons.org/python/white", color: "#3776AB" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg", color: "#E76F00" },
  { name: "PHP", icon: "https://cdn.simpleicons.org/php/white", color: "#777BB4" },
  { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/white", color: "#E34F26" },
  { name: "CSS3", icon: "https://cdn.simpleicons.org/css/white", color: "#1572B6" },
  { name: "Tailwind", icon: "https://cdn.simpleicons.org/tailwindcss/white", color: "#06B6D4" },
  { name: "Spring Boot", icon: "https://cdn.simpleicons.org/springboot/white", color: "#6DB33F" },
  { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/white", color: "#336791" },
  { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/white", color: "#4479A1" },
  { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/white", color: "#47A248" },
  { name: "Supabase", icon: "https://cdn.simpleicons.org/supabase/white", color: "#3ECF8E" },
  { name: "Git", icon: "https://cdn.simpleicons.org/git/white", color: "#F05032" },
];

const barOuterTop = { rest: { scaleY: 0 }, hover: { scaleY: 1, transition: { duration: 0.45, ease: "easeInOut" } } };
const barOuterBottom = { rest: { scaleY: 0 }, hover: { scaleY: 1, transition: { duration: 0.45, ease: "easeInOut" } } };
const barInnerTop = { rest: { scaleY: 0 }, hover: { scaleY: 1, transition: { duration: 0.45, ease: "easeInOut", delay: 0.2 } } };
const barInnerBottom = { rest: { scaleY: 0 }, hover: { scaleY: 1, transition: { duration: 0.45, ease: "easeInOut", delay: 0.2 } } };
const contentBlurVariants = {
  rest: { filter: "blur(0px)", opacity: 1, transition: { duration: 0.4 } },
  hover: { filter: "blur(6px)", opacity: 0.3, transition: { duration: 0.4 } },
};
const revealVariants = {
  rest: { opacity: 0, y: 12, pointerEvents: "none" },
  hover: { opacity: 1, y: 0, pointerEvents: "auto" },
};

function AnimatedFrame({ hoverColor = "#facc15" }) {
  const frameVariants = {
    rest: { stroke: "#ffffff", opacity: 0.3, transition: { duration: 0.3 } },
    hover: { stroke: hoverColor, opacity: 1, transition: { duration: 0.3 } },
  };
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
      <motion.rect
        x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)"
        fill="none" strokeWidth="2" strokeDasharray="8 6"
        variants={frameVariants}
      />
    </svg>
  );
}

function BandsYellow() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      <div className="absolute w-[260%] h-[260%] top-[-80%] left-[-80%] rotate-[-35deg] flex flex-col">
        <motion.div variants={barOuterTop} className="w-full h-[25%] bg-yellow-400 origin-top" />
        <motion.div variants={barInnerTop} className="w-full h-[25%] bg-yellow-400 origin-top" />
        <motion.div variants={barInnerBottom} className="w-full h-[25%] bg-yellow-400 origin-bottom" />
        <motion.div variants={barOuterBottom} className="w-full h-[25%] bg-yellow-400 origin-bottom" />
      </div>
    </div>
  );
}

function TapHint() {
  return (
    <div className="absolute top-2 right-2 z-30 rounded-md border border-white/10 bg-white/10 backdrop-blur-md px-2 py-1 text-[3vw] sm:text-[1.8vw] md:text-[1vw] uppercase tracking-wider text-white/80 pointer-events-none">
      Appuyer
    </div>
  );
}

const parcoursEntries = [
  { title: "Master 2 — SITW", years: "2024 — 2026", desc: "Systèmes d'Information & Technologie Web" },
  { title: "Licence Informatique", years: "2021 — 2024", desc: "Spécialité Systèmes d'Information" },
];

function ParcoursEntryRow({ entry, iconClass, revealTitleSize, revealYearSize, revealDescSize }) {
  return (
    <div className="flex items-start gap-2 sm:gap-3 w-full">
      <GraduationCap className={`text-black flex-shrink-0 mt-1 ${iconClass}`} strokeWidth={2.5} />
      <div className="flex-1">
        <div className="flex items-baseline justify-between gap-1 flex-wrap w-full">
          <span className={`${revealTitleSize} font-black uppercase leading-none text-black drop-shadow-md`}>{entry.title}</span>
          <span className={`${revealYearSize} font-bold text-white drop-shadow-md`}>{entry.years}</span>
        </div>
        <p className={`${revealDescSize} font-bold text-black mt-1 leading-tight`}>{entry.desc}</p>
      </div>
    </div>
  );
}

function ParcoursCard({
  className = "", titleSize = "text-3xl xl:text-[2.9vw]", bodySize = "text-base xl:text-[1.5vw]", mode = "hover", compact = false, padding = "p-6",
  revealTitleSize = "text-xl xl:text-[2.5vw]", revealYearSize = "text-sm xl:text-[1.1vw]", revealDescSize = "text-sm xl:text-[1.5vw]",
  revealPadding = "p-5", revealGap = "gap-4 xl:gap-6", iconClass = "w-10 h-10 xl:w-[3vw] xl:h-[3vw]",
  paginate = false,
}) {
  const [open, setOpen] = useState(false);
  const [degreeIndex, setDegreeIndex] = useState(0);
  const rotateRef = useRef(null);
  const isClickMode = mode === "click";

  const restartRotate = () => {
    if (rotateRef.current) clearInterval(rotateRef.current);
    if (!paginate) return;
    rotateRef.current = setInterval(() => {
      setDegreeIndex((i) => (i + 1) % parcoursEntries.length);
    }, 10000);
  };

  useEffect(() => {
    if (paginate && open) {
      restartRotate();
    } else if (rotateRef.current) {
      clearInterval(rotateRef.current);
    }
    return () => {
      if (rotateRef.current) clearInterval(rotateRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paginate, open]);

  const goUpDegree = (e) => {
    e.stopPropagation();
    if (degreeIndex === 0) return;
    setDegreeIndex((i) => i - 1);
    restartRotate();
  };
  const goDownDegree = (e) => {
    e.stopPropagation();
    if (degreeIndex === parcoursEntries.length - 1) return;
    setDegreeIndex((i) => i + 1);
    restartRotate();
  };

  return (
    <motion.div
      initial="rest"
      whileHover={!isClickMode ? "hover" : undefined}
      animate={isClickMode ? (open ? "hover" : "rest") : undefined}
      onClick={isClickMode ? () => setOpen((v) => !v) : undefined}
      whileTap={isClickMode ? { scale: 0.97 } : undefined}
      className={`relative bg-[#0c0c0c] ${padding} overflow-hidden rounded-md flex flex-col justify-center select-none ${isClickMode ? "cursor-pointer" : ""} ${className}`}
    >
      <AnimatedFrame hoverColor="#facc15" />
      <BandsYellow />
      {isClickMode && !open && <TapHint />}

      <motion.div variants={contentBlurVariants} className="relative z-0 flex flex-col items-center text-start justify-center h-full w-full">
        <h2 className={`${titleSize} uppercase leading-none ${compact ? "" : "mb-4"} text-white text-center`}>
          Parcours académique ?
        </h2>
        {!compact && (
          <p className={`${bodySize} text-white leading-relaxed max-w-lg mx-auto text-center`}>
            <Highlight delay={0.5}>5 ans d'études</Highlight> à l'Université Ahmed Ben Bella — Oran 1. <br />
            Une expérience <Highlight delay={0.9}>pleine de projets concrets</Highlight> et d'apprentissage intensif.
          </p>
        )}
      </motion.div>

      <motion.div variants={revealVariants} className={`absolute inset-0 z-20 ${revealPadding} flex flex-col justify-center ${revealGap} bg-yellow-400/20 backdrop-blur-md`}>
        {paginate ? (
          <div className="relative w-full flex items-center">
            <div className="flex-1 pr-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={degreeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.65, 0, 0.35, 1] }}
                >
                  <ParcoursEntryRow
                    entry={parcoursEntries[degreeIndex]}
                    iconClass={iconClass}
                    revealTitleSize={revealTitleSize}
                    revealYearSize={revealYearSize}
                    revealDescSize={revealDescSize}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
              <button
                onClick={goUpDegree}
                aria-label="Diplôme précédent"
                className={`flex items-center justify-center w-5 h-4 rounded-full transition-opacity ${degreeIndex === 0 ? "opacity-25 pointer-events-none" : "opacity-100"}`}
              >
                <ChevronUp size={14} strokeWidth={3} className="text-black" />
              </button>
              <button
                onClick={goDownDegree}
                aria-label="Diplôme suivant"
                className={`flex items-center justify-center w-5 h-4 rounded-full transition-opacity ${degreeIndex === parcoursEntries.length - 1 ? "opacity-25 pointer-events-none" : "opacity-100"}`}
              >
                <ChevronDown size={14} strokeWidth={3} className="text-black" />
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-start gap-2 sm:gap-3 w-full">
              <GraduationCap className={`text-black flex-shrink-0 mt-1 ${iconClass}`} strokeWidth={2.5} />
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-1 flex-wrap w-full">
                  <span className={`${revealTitleSize} font-black uppercase leading-none text-black drop-shadow-md`}>Licence Informatique</span>
                  <span className={`${revealYearSize} font-bold text-white drop-shadow-md`}>2021 — 2024</span>
                </div>
                <p className={`${revealDescSize} font-bold text-black mt-1 leading-tight`}>Spécialité Systèmes d'Information</p>
              </div>
            </div>
            <div className="w-full h-[1px] bg-white/20 my-1 rounded-full" />
            <div className="flex items-start gap-2 sm:gap-3 w-full">
              <GraduationCap className={`text-black flex-shrink-0 mt-1 ${iconClass}`} strokeWidth={2.5} />
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-1 flex-wrap w-full">
                  <span className={`${revealTitleSize} font-black uppercase leading-none text-black drop-shadow-md`}>Master 2 — SITW</span>
                  <span className={`${revealYearSize} font-bold text-white drop-shadow-md`}>2024 — 2026</span>
                </div>
                <p className={`${revealDescSize} font-bold text-black mt-1 leading-tight`}>Systèmes d'Information & Technologie Web</p>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

function TechKey({ tech, mode = "hover", isActive, onClick, sizeClass = "w-12 h-12 xl:w-[3.5vw] xl:h-[3.5vw]", nameSize = "text-[9px] xl:text-[0.6vw]" }) {
  const [restRotate] = useState(() => (Math.random() * 6 - 3).toFixed(1));
  const isClickMode = mode === "click";

  const keyVariants = {
    rest: { rotate: Number(restRotate), y: 0, scale: 1, boxShadow: "0 4px 0 #000, 0 4px 10px rgba(0,0,0,.4)", borderColor: "#2a2a2a" },
    hover: { rotate: 0, y: -8, scale: 1.1, boxShadow: `0 14px 0 #000, 0 20px 25px rgba(0,0,0,.5), 0 0 22px ${tech.color}`, borderColor: tech.color },
  };

  return (
    <motion.div
      initial="rest"
      whileHover={!isClickMode ? "hover" : undefined}
      animate={isClickMode ? (isActive ? "hover" : "rest") : undefined}
      onClick={isClickMode ? onClick : undefined}
      whileTap={isClickMode ? { scale: 1.05 } : { scale: 0.95 }}
      variants={keyVariants}
      transition={{ duration: 0.35, ease: [0.2, 0.9, 0.3, 1.3] }}
      className={`tech-key relative flex flex-col items-center justify-center rounded-lg border-2 bg-[#1a1a1a] select-none ${isClickMode ? "cursor-pointer" : "cursor-default"} ${sizeClass} ${isActive ? 'z-50' : 'z-10'}`}
    >
      <motion.img src={tech.icon} alt={tech.name} variants={{ rest: { filter: "grayscale(1) brightness(1.4)" }, hover: { filter: "none" } }} className="w-[45%] h-[45%] object-contain pointer-events-none" />
      <motion.span variants={{ rest: { opacity: 0, y: 6 }, hover: { opacity: 1, y: 0 } }} className={`absolute -bottom-5 font-cartoon tracking-wide whitespace-nowrap drop-shadow-md ${nameSize}`} style={{ color: tech.color }}>
        {tech.name}
      </motion.span>
    </motion.div>
  );
}

function TechCard({
  className = "", titleSize = "text-2xl xl:text-[2.5vw]", titleContainerClass = "text-center mb-3 lg:mb-4",
  gridContainerClass = "justify-center content-start", mode = "hover", keySizeClass, keyNameSize,
  gapClass = "gap-2.5 xl:gap-3.5", showTitle = true, isMobile = false
}) {
  const [activeKey, setActiveKey] = useState(null);

  useEffect(() => {
    if (mode !== "click") return;
    const handleOutsideClick = (e) => { if (!e.target.closest(".tech-key")) setActiveKey(null); };
    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, [mode]);

  if (isMobile) {
    return (
      <div className={`relative flex flex-col items-center justify-start ${className}`}>
        {showTitle && (
          <div className="w-full flex flex-col items-center justify-center text-center mb-4 z-10">
            <h2 className={`${titleSize} uppercase text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] leading-[1.1]`}>
              Technologies & <Highlight delay={0.2} className="mt-1">compétences</Highlight>
            </h2>
          </div>
        )}

        <div className="flex flex-wrap justify-center content-center w-full gap-x-1.5 gap-y-5 sm:gap-x-1 sm:gap-y-6 px-1 z-10">
          {techs.map((tech) => (
            <TechKey
              key={tech.name}
              tech={tech}
              mode={mode}
              isActive={activeKey === tech.name}
              onClick={() => setActiveKey(activeKey === tech.name ? null : tech.name)}
              sizeClass={keySizeClass}
              nameSize={keyNameSize}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative flex flex-col w-full ${className}`}>
      {showTitle && (
        <h2 className={`relative z-30 ${titleSize} uppercase text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] leading-tight ${titleContainerClass}`}>
          Technologies et <Highlight className="ml-1" delay={0.2}>Mes compétences</Highlight>
        </h2>
      )}
      <div className="relative z-0 grid grid-cols-5 place-items-center w-full px-4 gap-x-2 gap-y-3 xl:gap-x-2 xl:gap-y-3.25">
        {techs.map((tech) => (
          <TechKey key={tech.name} tech={tech} mode={mode} isActive={activeKey === tech.name} onClick={() => setActiveKey(activeKey === tech.name ? null : tech.name)} sizeClass={keySizeClass} nameSize={keyNameSize} />
        ))}
      </div>
    </div>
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
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='112' height='112'%3E%3Crect x='8' y='8' width='96' height='96' rx='12' fill='none' stroke='%23facc15' stroke-opacity='0.55' stroke-width='2' stroke-dasharray='7 5'/%3E%3C/svg%3E\")",
          backgroundSize: "112px 112px",
        }}
      />

      <motion.h2
        initial={{ opacity: 0, scale: 0.92, y: 10 }}
        animate={visible ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 10 }}
        transition={{ duration: 0.22, ease: [0.65, 0, 0.35, 1] }}
        className="relative z-10 font-cartoon uppercase text-white text-center leading-[0.88]
                   text-[14vw] sm:text-[10vw] md:text-[7vw] xl:text-[8vw]"
      >
        QUI
        <br />
        <span className="bg-yellow-400 text-black px-2 pb-1 md:px-3 md:pb-0">SUIS-JE ?</span>
      </motion.h2>
    </motion.div>
  );
}

function BackgroundGrid() {
  return (
    <div
      className="absolute -inset-[60%] z-0 pointer-events-none rotate-[-35deg]
                 bg-[length:112px_112px] md:bg-[length:152px_152px]
                 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27112%27%20height=%27112%27%3E%3Crect%20x=%278%27%20y=%278%27%20width=%2796%27%20height=%2796%27%20rx=%2712%27%20fill=%27none%27%20stroke=%27%23151515%27%20stroke-width=%272%27%20stroke-dasharray=%276%204%27/%3E%3C/svg%3E')]
                 md:bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27152%27%20height=%27152%27%3E%3Crect%20x=%2712%27%20y=%2712%27%20width=%27128%27%20height=%27128%27%20rx=%2716%27%20fill=%27none%27%20stroke=%27%23151515%27%20stroke-width=%272%27%20stroke-dasharray=%276%204%27/%3E%3C/svg%3E')]"
    />
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setShowOverlay(false), 650);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <div ref={sectionRef} className="w-full h-full relative">
      {/* DESKTOP : colonne gauche élargie (0.55) + colonne droite rétrécie (0.45) alignée sur le trait rouge */}
      <section className="hidden md:flex relative w-full h-screen bg-[#080808] overflow-hidden font-cartoon text-white flex-row px-6 py-6 gap-5">
        <AnimatePresence>
          {showOverlay && <IntroOverlay key="intro" startAnimation={isInView} />}
        </AnimatePresence>
        <BackgroundGrid />

        {/* Partie Gauche Desktop */}
        <motion.div
          initial={false}
          animate={{ opacity: showOverlay ? 0 : 1 }}
          transition={{ duration: 0.25 }}
          className="relative flex-[0.70] h-full flex flex-col justify-center items-center text-center gap-5 px-3 lg:px-5 z-10"
        >
          <div className="flex flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={!showOverlay ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="relative z-10 text-4xl lg:text-5xl xl:text-[3.2vw] uppercase tracking-wide text-white/70 mb-1"
            >
              {smallIntro}
            </motion.p>

            <div className="relative inline-block select-none">
              <GiantName isVisible={!showOverlay} className="relative z-10 text-[10vw] xl:text-[12vw] p-1" />
            </div>
          </div>

          <DesktopBioBlock isVisible={!showOverlay} />
        </motion.div>

        {/* Partie Droite Desktop : largeur rétrécie pour tenir dans l'espace du trait rouge */}
        <div className="flex flex-col flex-[0.40] min-w-0 h-full py-2 gap-5 z-10">
          <ParcoursCard className="flex-[0.45] w-full" mode="hover" />
          <TechCard
            className="flex-[0.55] w-full"
            mode="hover"
            isMobile={false}
            titleContainerClass="text-center w-full mb-3 lg:mb-4"
            keySizeClass="w-14 h-14 lg:w-16 lg:h-16 xl:w-[4.6vw] xl:h-[4.6vw]"
            keyNameSize="text-[9px] xl:text-[0.6vw]"
            gapClass=""
          />
        </div>
      </section>

      {/* MOBILE (Inchangé) */}
      <section className="flex md:hidden relative w-full h-[100dvh] bg-[#080808] overflow-hidden font-cartoon text-white flex-col px-4 pb-2 gap-2">
        <AnimatePresence>
          {showOverlay && <IntroOverlay key="intro-mobile" startAnimation={isInView} />}
        </AnimatePresence>
        <BackgroundGrid />

        <div className="relative flex-shrink-0 flex flex-col justify-center items-center text-center z-10 pt-22 pb-0">
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={!showOverlay ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="relative z-10 text-[7.5vw] sm:text-[4.8vw] uppercase tracking-wide text-white/70 mb-0.5"
          >
            {smallIntro}
          </motion.p>

          <div className="relative inline-block select-none z-10">
            <GiantName
              isVisible={!showOverlay}
              className="relative z-10 text-[25vw] sm:text-[14vw] p-1 mb-1 w-fit"
            />
          </div>

          <DesktopBioBlockPhone isVisible={!showOverlay} />
        </div>

        <div className="relative flex-1 flex flex-col justify-end min-h-0 z-10 mt-2 pb-2 w-full">
          <motion.div
            initial={{ opacity: 0, x: -20, y: 20 }}
            animate={!showOverlay ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.5 }}
            className="relative w-[85%] h-[110px] z-20 self-start -mb-6 rotate-[-4deg] shadow-[8px_10px_20px_rgba(0,0,0,.8)]"
          >
            <ParcoursCard
              className="w-full h-full border border-yellow-400/30 rounded-lg"
              mode="click"
              compact
              padding="p-3"
              titleSize="text-[4.5vw]"
              revealTitleSize="text-[4.2vw]"
              revealYearSize="text-[3.5vw]"
              revealDescSize="text-[3.2vw]"
              revealPadding="p-2"
              revealGap="gap-2"
              iconClass="w-8 h-8"
              paginate
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20, y: 15 }}
            animate={!showOverlay ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.35 }}
            className="relative w-[94%] z-10 self-end"
          >
            <TechCard
              className="w-full bg-[#0c0c0c] border border-white/10 shadow-2xl rounded-xl pt-6 pb-6 px-2"
              mode="click"
              showTitle
              isMobile={true}
              titleSize="text-[5vw] sm:text-[4.5vw]"
              keySizeClass="w-[12vw] h-[12vw] max-w-[45px] max-h-[45px]"
              keyNameSize="text-[7.5px] sm:text-[9px]"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}