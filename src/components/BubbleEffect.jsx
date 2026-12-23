import React, { useEffect, useRef, useState, useCallback } from "react";
import { Player } from "@lordicon/react/dist/player.js";

import "../styles/BubbleEffect.css";

const ICON_SIZES = {
  large: 56,
  medium: 48,
  small: 36,
};

function BubbleEffect({ isActive, icon }) {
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

  // Play animation whenever active state changes
  useEffect(() => {
    if (isActive && playerRef.current) {
      playerRef.current.playFromBeginning();
    }
  }, [isActive]);

  return (
    <div className="flex flex-col items-center justify-around relative cursor-pointer">
      <label className="flex items-center justify-center relative wrapper bubb">
        <input
          type="checkbox"
          name="dummy"
          value="on"
          className={`bubble ${isActive ? "active-section" : ""}`}
          readOnly
        />

        <div className="lord-icon flex absolute 3xl:top-1 3xl:left-1 4xl:top-1 4xl:left-1">
          <Player
            ref={playerRef}
            icon={icon}
            size={iconSize}
            onComplete={() => playerRef.current?.playFromBeginning()}
          />
        </div>
      </label>
    </div>
  );
}

export default React.memo(BubbleEffect);
