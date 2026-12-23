import { lazy } from "react";

// Lazy load all page components for code splitting
const About = lazy(() => import("../pages/About"));
const Skills = lazy(() => import("../pages/Skills"));
const WorkExperience = lazy(() => import("../pages/WorkExperience"));
const Education = lazy(() => import("../pages/Education"));
const Contact = lazy(() => import("../pages/Contact"));
const GalaxyAnimation = lazy(() => import("../pages/GalaxyAnimation"));

const Pages = {
  About,
  Skills,
  WorkExperience,
  Education,
  Contact,
  GalaxyAnimation,
};

export default Pages;
