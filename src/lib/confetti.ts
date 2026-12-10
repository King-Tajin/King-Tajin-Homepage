export interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotation: number;
  color: string;
  size: number;
  velocityX: number;
  velocityY: number;
  rotationSpeed: number;
}

const COLORS = [
  "#C41E3A",
  "#FFD700",
  "#A4C639",
  "#FFBF00",
  "#E23D28",
  "#FFE135",
];
const PIECES_PER_SIDE = 30;

const createPiece = (id: number, fromLeft: boolean): ConfettiPiece => {
  const spread = (Math.random() * Math.PI) / 3 - Math.PI / 6;
  const angle = fromLeft ? spread : Math.PI + spread;
  const velocity = 20 + Math.random() * 30;
  return {
    id,
    x: fromLeft ? -5 : 105,
    y: 20 + Math.random() * 60,
    rotation: Math.random() * 360,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    size: 6 + Math.random() * 10,
    velocityX: Math.cos(angle) * velocity,
    velocityY: Math.sin(angle) * velocity - 15,
    rotationSpeed: (Math.random() - 0.5) * 1000,
  };
};

export const createConfetti = (): ConfettiPiece[] =>
  Array.from({ length: PIECES_PER_SIDE * 2 }, (_, i) =>
    createPiece(i, i < PIECES_PER_SIDE)
  );
