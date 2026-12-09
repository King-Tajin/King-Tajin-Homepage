import { useState } from "react";
import { motion } from "framer-motion";

type ParticleType = "chili" | "lime" | "salt";

interface Particle {
  id: number;
  x: number;
  delay: number;
  duration: number;
  type: ParticleType;
}

const PARTICLE_COUNT = 40;
const PARTICLE_TYPES: ParticleType[] = ["chili", "lime", "salt"];

const PARTICLE_COLORS: Record<ParticleType, string> = {
  chili: "bg-tajin-red",
  lime: "bg-tajin-lime",
  salt: "bg-crown-gold",
};

const createParticles = (): Particle[] =>
  Array.from({ length: PARTICLE_COUNT }, (_, id) => ({
    id,
    x: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
    type: PARTICLE_TYPES[Math.floor(Math.random() * PARTICLE_TYPES.length)],
  }));

export default function TajinRain() {
  const [particles] = useState(createParticles);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ height: "100vh" }}
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute h-2 w-2 ${PARTICLE_COLORS[particle.type]} opacity-60`}
          style={{
            left: `${particle.x}%`,
            top: "-20px",
          }}
          animate={{
            y: ["0px", "calc(100vh + 20px)"],
            rotate: [0, 360],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
