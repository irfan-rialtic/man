import { useEffect } from "react";
import { useLoader } from "../../contexts/LoaderContext";
import { useGLTF, useTexture } from "@react-three/drei";
import portalGLB from "../../models/portal.glb";
import bakedPortal from "../../models/baked.jpg";

export default function Preloader() {
  const { setIsLoaded } = useLoader();

  useEffect(() => {
    // Preload assets
    useGLTF.preload(portalGLB);
    useTexture.preload(bakedPortal);

    // Simulate loading time for main content
    const timer = setTimeout(() => setIsLoaded(true), 1000);

    return () => clearTimeout(timer);
  }, [setIsLoaded]);

  return null; // renders nothing
}
