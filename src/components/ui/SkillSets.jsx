import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Technologies from "./Technologies";
import SkillsData from "../../constants/Skills";

function SkillSets() {
  const [hoveredSkillSet, setHoveredSkillSet] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // ✅ Update mobile state on resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Animation variants for smooth open/close
  const expandVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: "auto" },
    exit: { opacity: 0, height: 0 },
  };

  return (
    <div className="w-full mx-auto">
      <div className="flex flex-row items-start flex-wrap">
        {SkillsData.map((skillSet, index) => {
          const isActive = activeIndex === index;
          const isHovered = hoveredSkillSet === skillSet.skillSet;

          return (
            <div
              key={index}
              className={`w-full sm:mx-15 overflow-hidden rounded-3xl mx-4 mb-8 transition-all duration-300 ${isMobile && isActive ? "expanded" : ""
                }`}
              onMouseEnter={() => setHoveredSkillSet(skillSet.skillSet)}
              onMouseLeave={() => setHoveredSkillSet(null)}
              onClick={() => setActiveIndex(index)}
            >
              <div className="block p-4 bg-zinc-900 relative group italic cursor-pointer overflow-hidden">

                {/* Expanding gradient circle */}
                <div
                  className={`absolute -top-20 -right-20 rounded-full duration-500 ease-in-out ${skillSet.color}`}
                  style={{
                    transform: `scale(${isHovered || (isMobile && isActive) ? 35 : 1})`,
                    height: "8rem",
                    width: "9rem",
                  }}
                />

                {/* Skillset Title */}
                <div
                  className={`font-bold text-lg md:text-2xl text-white relative z-10 transition-colors group-hover:text-black`}
                >
                  {skillSet.skillSet}
                </div>

                {/* Animated Technologies */}
                <AnimatePresence>
                  {(!isMobile || (isMobile && isActive)) && (
                    <motion.div
                      key="tech-section"
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      variants={expandVariants}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="flex flex-wrap flex-row text-white relative mt-2 overflow-hidden"
                    >
                      {skillSet.technologies.map((technology, idx) => (
                        <div key={idx} className="p-1">
                          <Technologies Icon={technology.icon} Text={technology.name} />
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SkillSets;
