// Small generated badge icon for tools that have no logo asset.
const badge = (label, bg) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="${bg}"/><text x="24" y="31" font-family="Arial,Helvetica,sans-serif" font-size="20" font-weight="700" text-anchor="middle" fill="#fff">${label}</text></svg>`
  )}`;

const SkillsData = [
  {
    skillSet: "VFX Tools",
    color: "bg-pink-500",
    technologies: [
      { name: "Nuke", icon: badge("Nk", "#1f2937") },
      { name: "Silhouette", icon: badge("Si", "#b45309") },
      { name: "Mocha", icon: badge("Mo", "#7c3aed") },
      { name: "Maya", icon: badge("Ma", "#0e7490") },
      { name: "Photoshop", icon: badge("Ps", "#1d4ed8") },
      { name: "Premiere Pro", icon: badge("Pr", "#6d28d9") },
      { name: "3D Equalizer", icon: badge("3D", "#047857") },
    ],
  },
  {
    skillSet: "Compositing & Tracking",
    color: "bg-purple-500",
    technologies: [
      { name: "After Effects", icon: badge("Ae", "#5b21b6") },
      { name: "DaVinci Fusion", icon: badge("Fu", "#0369a1") },
      { name: "Mocha Pro", icon: badge("Mp", "#6d28d9") },
      { name: "PFTrack", icon: badge("Pf", "#be123c") },
      { name: "SynthEyes", icon: badge("Sy", "#0f766e") },
      { name: "DaVinci Resolve", icon: badge("Dr", "#b91c1c") },
    ],
  },
  {
    skillSet: "3D, Look-dev & Pipeline",
    color: "bg-green-500",
    technologies: [
      { name: "Houdini", icon: badge("Hd", "#c2410c") },
      { name: "Blender", icon: badge("Bl", "#ea580c") },
      { name: "ZBrush", icon: badge("Zb", "#1f2937") },
      { name: "Substance Painter", icon: badge("Sp", "#be185d") },
      { name: "Arnold", icon: badge("Ar", "#0e7490") },
      { name: "ShotGrid", icon: badge("Sg", "#15803d") },
    ],
  },
];

export default SkillsData;
