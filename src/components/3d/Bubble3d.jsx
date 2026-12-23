import { useRef } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { TextureLoader, DoubleSide } from "three";

export default function Bubble3D({ icon, link, position = [0, 1, 0], size = 1, color }) {
  const bubbleRef = useRef();
  const texture = useLoader(TextureLoader, icon);
  // access canvas DOM element
  const { gl } = useThree();

  useFrame(({ clock }) => {
    if (bubbleRef.current) {
      bubbleRef.current.position.y =
        position[1] + Math.sin(clock.getElapsedTime()) * 0.2;
      bubbleRef.current.rotation.y += 0.002;
    }
  });

  const handleClick = () => {
    if (link) window.open(link, "_blank", "noopener,noreferrer");
  };

  // pointer handlers: set cursor on the canvas element
  const handlePointerOver = (e) => {
    e.stopPropagation();
    // important: set cursor on canvas DOM element, not body
    if (gl?.domElement) gl.domElement.style.cursor = "pointer";
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    if (gl?.domElement) gl.domElement.style.cursor = "auto";
  };

  return (
    <group ref={bubbleRef} position={position}>
      {/* Bubble geometry */}
      <mesh
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[size, 64, 64]} />
        {/* Main transparent material */}
        <meshPhysicalMaterial
          color={color}
          transparent
          opacity={0.25}
          roughness={0.05}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.2}
          reflectivity={1}
          side={DoubleSide}
          depthWrite={false}
          depthTest={true}
          transmission={1}          // glass-like transparency
          thickness={0.5}           // bubble thickness
        />
      </mesh>
      {/* Icon inside bubble */}
      <sprite
        scale={[size * 1.2, size * 1.2, 1]}
      >
        <spriteMaterial
          map={texture}
          transparent
          depthWrite={false}  // don’t block other objects
          depthTest={false}   // ignore bubble depth
        />
      </sprite>
    </group>
  );
}
