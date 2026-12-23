import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { BufferGeometry, Float32BufferAttribute, PointsMaterial } from "three";

// Constants for configuration
const STAR_COUNT_DESKTOP = 6000;
const STAR_COUNT_MOBILE = 2500; // phones have less GPU/CPU headroom and smaller screens
const GALAXY_SPREAD = 2000;
const STAR_SIZE = 2.2; // world units; 0.6 was sub-pixel at this camera distance, so stars looked faint
const CAMERA_SMOOTHNESS = 0.05;

const Stars = () => {
  const mesh = useRef();
  const { camera, pointer, scene } = useThree();

  // Precompute random star positions
  const positions = useMemo(() => {
    const count = window.innerWidth < 768 ? STAR_COUNT_MOBILE : STAR_COUNT_DESKTOP;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * GALAXY_SPREAD;
      pos[i3 + 1] = (Math.random() - 0.5) * GALAXY_SPREAD;
      pos[i3 + 2] = (Math.random() - 0.5) * GALAXY_SPREAD;
    }
    return pos;
  }, []);

  // Create geometry once
  const geometry = useMemo(() => {
    const geom = new BufferGeometry();
    geom.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return geom;
  }, [positions]);

  // Create material once
  const material = useMemo(
    () => new PointsMaterial({ color: 0xffffff, size: STAR_SIZE }),
    []
  );

  // Dispose geometry & material on unmount (memory optimization)
  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  // Animate rotation and smooth camera movement
  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.x += 0.0008;
      mesh.current.rotation.y += 0.001;
    }

    const targetX = pointer.x * 500;
    const targetY = -pointer.y * 500;

    camera.position.x += (targetX - camera.position.x) * CAMERA_SMOOTHNESS;
    camera.position.y += (targetY - camera.position.y) * CAMERA_SMOOTHNESS;

    camera.lookAt(scene.position);
  });

  return <points ref={mesh} geometry={geometry} material={material} />;
};

// Every section has its own star field; only the visible one keeps animating.
// "demand" still renders on mount/resize, so hidden sections keep a static frame.
const GalaxyAnimation = ({ isActive = true }) => {
  // On touch devices, stop animating while a form field is focused: the on-screen
  // keyboard + a 60fps WebGL loop is what makes typing feel laggy on phones.
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) return undefined;
    const isField = (el) => el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
    const onFocusIn = (e) => isField(e.target) && setTyping(true);
    const onFocusOut = () => setTyping(false);
    window.addEventListener("focusin", onFocusIn);
    window.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return (
    <div className="h-screen">
      <Canvas
        camera={{ position: [0, 0, 500], fov: 80 }}
        frameloop={isActive && !typing ? "always" : "demand"}
        dpr={[1, 2]} // cap at 2x so retina stays crisp without 3x overdraw
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <Stars />
      </Canvas>
    </div>
  );
};

export default GalaxyAnimation;
