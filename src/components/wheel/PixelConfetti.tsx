import { m } from "framer-motion";
import type { ConfettiPiece } from "@/lib/confetti";

export default function PixelConfetti({ pieces }: { pieces: ConfettiPiece[] }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {pieces.map((piece) => (
        <m.div
          key={piece.id}
          initial={{
            x: `calc(${piece.x}vw)`,
            y: `calc(${piece.y}vh)`,
            rotate: piece.rotation,
            opacity: 1,
            scale: 1,
          }}
          animate={{
            x: `calc(${piece.x + piece.velocityX}vw)`,
            y: `calc(${piece.y + piece.velocityY}vh + ${Math.abs(piece.velocityY) * 10}vh)`,
            rotate: piece.rotation + piece.rotationSpeed,
            opacity: 0,
            scale: 0.3,
          }}
          transition={{ duration: 3, ease: [0.17, 0.67, 0.83, 0.67] }}
          className="absolute"
          style={{
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            backgroundColor: piece.color,
            border: "2px solid #000",
            boxShadow: "2px 2px 0 rgba(0,0,0,0.3)",
          }}
        />
      ))}
    </div>
  );
}
