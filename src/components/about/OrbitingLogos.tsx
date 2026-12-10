import { useEffect, useState } from "react";

const LOGOS = [
  { name: "Minecraft", url: "/images/icons/minecraft_social_icon.png" },
  { name: "CurseForge", url: "/images/icons/curseforge_icon.svg" },
  { name: "Modrinth", url: "/images/icons/modrinth.svg" },
  { name: "NeoForge", url: "/images/icons/neoforged.png" },
  { name: "Java", url: "/images/icons/java-original.svg" },
  { name: "C#", url: "/images/icons/csharp.svg" },
  { name: "Thunderstore", url: "/images/icons/thunderstore.svg" },
  { name: "BepInEx", url: "/images/icons/BepInEx.svg" },
  { name: "Slots & Daggers", url: "/images/icons/S&D.png" },
];

const ORBIT_RADIUS = 145;
const ORBIT_PERIOD_MS = 10000;

export default function OrbitingLogos() {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let animationId: number;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      setRotation(((elapsed / ORBIT_PERIOD_MS) * 360) % 360);
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <>
      {LOGOS.map((logo, index) => {
        const angle = index * (360 / LOGOS.length) - 90 + rotation;
        const x = Math.cos((angle * Math.PI) / 180) * ORBIT_RADIUS;
        const y = Math.sin((angle * Math.PI) / 180) * ORBIT_RADIUS;

        return (
          <div
            key={logo.name}
            className="pixel-border-sm absolute flex h-12 w-12 items-center justify-center overflow-hidden bg-obsidian-800 transition-transform"
            style={{
              left: "50%",
              top: "50%",
              transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
            }}
          >
            <img
              src={logo.url}
              alt={logo.name}
              className="h-8 w-8 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        );
      })}
    </>
  );
}
