import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Evolution from "./components/Evolution"; // 1. Import du composant
import ProjectsHolder from "./components/ProjectsHolder";
import ArchiveHolder from "./components/ArchiveHolder";
import Contact from "./components/Contact";
import ThankYou from "./components/ThankYou";
import { useFullPageScroll } from "./hooks/useFullPageScroll";
import { useIsDesktop } from "./hooks/useIsDesktop";

const sections = [
  { id: "hero", label: "Accueil", Component: Hero, color: "#ffffff", text: "dark" },
  { id: "about", label: "Qui suis-je", Component: About, color: "#facc15", text: "dark" },
  { id: "projects", label: "Projets", Component: ProjectsHolder, color: "#ef4444", text: "light" },
  { id: "archives", label: "Archives", Component: ArchiveHolder, color: "#6b7280", text: "light" },
  { id: "parcours", label: "Parcours", Component: Evolution, color: "#22c55e", text: "light" },
  { id: "contact", label: "contact", Component: Contact, color: "#3b82f6", text: "dark" },
  { id: "thanks", label: "Merci", Component: ThankYou, color: "#a855f7", text: "light" },
];

function App() {
  const isDesktop = useIsDesktop();
  const { index, goTo } = useFullPageScroll(sections.length);

  return (
    <div className="relative w-full h-dvh overflow-hidden bg-[#050505] selection:bg-yellow-500 selection:text-black">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@700;800;900&family=Inter:wght@300;400;600&family=Noto+Sans+Arabic:wght@400;700&display=swap');
          .font-display { font-family: 'Manrope', sans-serif; }
          .font-body { font-family: 'Inter', 'Noto Sans Arabic', sans-serif; }
          .glass-effect { background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.3); }
          .scrollbar-none::-webkit-scrollbar { display: none; }
          .scrollbar-none { scrollbar-width: none; -ms-overflow-style: none; }
        `}
      </style>

      <Navbar sections={sections} activeIndex={index} onNavigate={goTo} isDesktop={isDesktop} />

      <motion.main
        className="flex flex-col w-full h-full"
        style={{ willChange: "transform" }}
        animate={{ y: `-${index * 100}%` }}
        transition={{ type: "tween", duration: 0.32, ease: [0.65, 0, 0.35, 1] }}
      >
        {sections.map(({ id, Component, className = "" }, i) => (
          <section
            key={id}
            id={id}
            className={`w-full h-dvh flex-shrink-0 ${className}`}
            style={{
              contentVisibility: i === index ? "visible" : "auto",
              containIntrinsicSize: "100vw 100dvh",
            }}
          >
            <motion.div
              className="h-full w-full"
              style={{
                willChange: "opacity, transform, filter",
                backfaceVisibility: "hidden",
              }}
              animate={{
                opacity: i === index ? 1 : 0.35,
                scale: i === index ? 1 : 0.96,
                filter: i === index ? "blur(0px)" : "blur(2px)",
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Component sections={sections} onNavigate={goTo} />
            </motion.div>
          </section>
        ))}
      </motion.main>
    </div>
  );
}

export default App;