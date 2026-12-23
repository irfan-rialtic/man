import { useEffect, useRef, useState, useCallback } from "react";
import Intro3DSection from "./Intro3DModels";
import { Player } from "@lordicon/react/dist/player.js";
import Scroll from "../assets/animations/Scroll.json";

const ICON_SIZES = {
  large: 132,
  medium: 108,
  small: 84,
};

const About = ({ isActive = true }) => {
  const playerRef = useRef(null);

  const [iconSize, setIconSize] = useState(ICON_SIZES.small);

  // Update icon size based on screen width
  const updateSize = useCallback(() => {
    const width = window.innerWidth;
    if (width >= 1200) {
      setIconSize(ICON_SIZES.large);
    } else if (width >= 768) {
      setIconSize(ICON_SIZES.medium);
    } else {
      setIconSize(ICON_SIZES.small);
    }
  }, []);

  useEffect(() => {
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [updateSize]);

  const txt = `
A VFX Artist 🎬 at Whales Visual Effects with 6+ years of experience in roto, paint/prep and compositing ✨.
I craft clean, production-ready shots 🎯 with Nuke, Silhouette and Mocha 🛠️, and thrive on tight deadlines, fine detail and award-winning teamwork 🏆.
  `;

  return (
    <div className="h-full w-full p-4 flex flex-col lg:flex-row justify-center items-center">
      {/* 🔹 Top Section (on mobile/tablet), Left on desktop */}
      <div className="h-1/2 lg:w-1/2 text-left">
        <div className="flex text-3xl md:text-4xl lg:text-6xl font-black text-amber-300">
          <div className="flex flex-col lg:flex-col items-start lg:items-start gap-2 pb-4">
            <span className="hero-badge">
              <span className="hero-badge__dot" /> VFX Artist
            </span>
            <span className="hero-greeting">
              Hola! I'm <span className="hero-wave">👋🏻</span>
            </span>
            <span className="hero-name flex items-center gap-2">
              Mohammed Mannan
            </span>
          </div>
          <div style={{ width: "20%" }} className="flex flex-start lg:flex-end">
            <Player
              ref={playerRef}
              icon={Scroll}
              size={iconSize}
              onComplete={() => playerRef.current?.playFromBeginning()}
            />
          </div>
        </div>
        <p className="hero-bio text-base md:text-lg lg:text-2xl font-semibold leading-relaxed">
          {txt}
        </p>
      </div>

      {/* 🔹 Bottom Section (on mobile/tablet), Right on desktop */}
      <div className="h-1/2 lg:h-full w-full lg:w-1/2 h-[300px] h-[50vh] bg-transparent">
        <Intro3DSection isActive={isActive} />
      </div>
    </div>
  );
};

export default About;
