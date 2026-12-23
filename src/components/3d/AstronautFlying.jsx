import { useRef, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useFBX } from "@react-three/drei";

export default function AstronautFlying({
  fbxPath,
  scale = 0.01,
  stable = false,
  glowColor = "#ffffff",
  rotationSpeed = 0.005,
}) {
  const fbx = useFBX(fbxPath);
  const ref = useRef();
  const glowRef = useRef();
  const { size, gl } = useThree(); // gl for cursor styling

  // Mouse position for rotation (kept in a ref so mouse moves don't re-render the model)
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / size.width - 0.5) * 2;
      const y = (e.clientY / size.height - 0.5) * 2;
      mouse.current = { x, y };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [size]);

  // Pointer state for cursor
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    gl.domElement.style.cursor = hovered ? "pointer" : "auto";
  }, [hovered, gl.domElement]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (!stable && ref.current) {
      // Floating motion
      ref.current.position.x = Math.sin(t * 0.5) * 0.5;
      ref.current.position.y = Math.sin(t * 0.8) * 0.3;
      ref.current.position.z = Math.cos(t * 0.4) * 0.5;

      // Auto rotation
      ref.current.rotation.y += rotationSpeed;
      ref.current.rotation.x += rotationSpeed * 0.6;

      // Mouse-based rotation
      ref.current.rotation.y += mouse.current.x * 0.05;
      ref.current.rotation.x += -mouse.current.y * 0.05;
    }

    if (glowRef.current) {
      glowRef.current.intensity = 0.8 + Math.sin(t * 3) * 0.4;
    }
  });

  return (
    <group
      ref={ref}
      scale={scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <primitive object={fbx} />
      <pointLight
        ref={glowRef}
        color={glowColor}
        intensity={1.5}
        distance={4}
        decay={2}
        position={[0, 0, 0]}
      />
    </group>
  );
}
