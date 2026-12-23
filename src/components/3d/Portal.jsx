import {
  shaderMaterial,
  Sparkles,
  useTexture,
  useGLTF,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import { useFrame, extend } from "@react-three/fiber";

import portalVertexShader from "../../shaders/portal/vertex.js";
import portalFragmentShader from "../../shaders/portal/fragment.js";
import portalGLB from "../../models/portal.glb";
import bakedPortal from "../../models/baked.jpg";

import AstronautFlying from "./AstronautFlying.jsx";
import { astronaut } from "../../constants/3DModels.js";
import linkedInIcon from "../../assets/icons/social/linkedin.svg";
import gmail from "../../assets/icons/social/gmail.svg";
import Bubble3D from "./Bubble3d.jsx";
import { CONTACT_EMAIL } from "../../constants/Contact.js";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";

// Custom Shader
const PortalMaterial = shaderMaterial(
  {
    uTime: 0,
    uColorStart: new THREE.Color("#ffffff"),
    uColorEnd: new THREE.Color("#000000"),
  },
  portalVertexShader,
  portalFragmentShader
);
extend({ PortalMaterial });

export default function Portal() {

  // ✅ Use the preloaded assets inside Canvas
  const { nodes } = useGLTF(portalGLB);
  const bakedTexture = useTexture(bakedPortal);
  bakedTexture.flipY = false;

  const portalMaterial = useRef();

  // Distances for OrbitControls
  const [minDistance, setMinDistance] = useState(6);
  const [maxDistance, setMaxDistance] = useState(15);

  // Optimized resize handler
  const updateSize = useCallback(() => {
    const width = window.innerWidth;
    if (width >= 1200) {
      setMinDistance(8);
      setMaxDistance(15);
    } else if (width >= 768) {
      setMinDistance(6);
      setMaxDistance(15);
    } else {
      setMinDistance(9);
      setMaxDistance(16);
    }
  }, []);

  useEffect(() => {
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [updateSize]);

  // Animate portal shader
  useFrame((state) => {
    if (portalMaterial.current) {
      portalMaterial.current.uTime = state.clock.elapsedTime;
    }
  });

  // Memoize bubbles config
  const bubbles = useMemo(
    () => [
      {
        icon: linkedInIcon,
        label: "LinkedIn",
        link: "https://www.linkedin.com/in/mannan-mohammed-802bb129a/",
        position: [1, 1.5, 1.5],
        size: 0.275,
        color: "#fafa57",
      },
      {
        icon: gmail,
        label: "Gmail",
        link: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`,
        position: [-1, 1.25, 1.5],
        size: 0.275,
        color: "#fafa57",
      },
    ],
    []
  );

  return (
    <>
      {/* Camera controls */}
      <OrbitControls
        makeDefault
        target={[0, 6, 0]}
        maxPolarAngle={(85 * Math.PI) / 180}
        enableRotate
        minAzimuthAngle={0}
        maxAzimuthAngle={(350 * Math.PI) / 180}
        minDistance={minDistance}
        maxDistance={maxDistance}
      />

      <group rotation={[0, -Math.PI / 4, 0]} position={[0, 5.5, 0]}>
        {/* Lights */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.8} />
        <pointLight position={[-5, 5, 5]} intensity={1.0} />
        <pointLight position={[0, -5, 5]} intensity={0.6} />

        {/* Baked Mesh */}
        <mesh geometry={nodes.baked.geometry}>
          <meshBasicMaterial map={bakedTexture} />
        </mesh>

        {/* Pole lights */}
        {[nodes.poleLightA, nodes.poleLightB].map((pole, i) => (
          <mesh key={i} geometry={pole.geometry} position={pole.position}>
            <meshBasicMaterial color="#ffffe5" />
          </mesh>
        ))}

        {/* Portal light */}
        <mesh
          geometry={nodes.portalLight.geometry}
          position={nodes.portalLight.position}
          rotation={nodes.portalLight.rotation}
        >
          <portalMaterial ref={portalMaterial} />
        </mesh>

        {/* Astronaut */}
        <group position={[0, 0.8, 0.75]} scale={0.02}>
          <AstronautFlying
            fbxPath={astronaut}
            stable={false}
            glowColor="#ffffff"
            scale={0.16}
          />
          <pointLight
            color="#ffffff"
            intensity={1.5}
            distance={5}
            decay={2}
            position={[0, 0, 0]}
          />
        </group>

        {/* Sparkles */}
        <Sparkles
          size={6}
          scale={[4, 2, 4]}
          position-y={1}
          speed={0.2}
          count={40}
        />

        {/* Bubbles */}
        {bubbles.map((bubble, i) => (
          <Bubble3D key={i} {...bubble} />
        ))}
      </group>
    </>
  );
}
