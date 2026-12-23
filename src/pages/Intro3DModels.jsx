import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import Portal from "../components/3d/Portal";

const Intro3DSection = ({ isActive = true }) => {
  return (
    <div className="flex h-[50vh] lg:h-[90vh]">
      <div
        style={{
          width: "100%",
          height: "100%",
          overflow: "hidden",
          touchAction: "none", // stops pinch-zoom / default gestures over the scene
          overscrollBehavior: "none", // prevents scroll chaining to body
        }}
        onWheel={(e) => e.stopPropagation()} // keep wheel zoom from triggering section scroll
      >
        <Canvas
          camera={{ position: [3, 3, 8], fov: 40 }}
          frameloop={isActive ? "always" : "demand"}
        >
          <Suspense>
            <Portal />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
};

export default Intro3DSection;
