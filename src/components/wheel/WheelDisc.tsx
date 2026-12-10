import type { RefObject } from "react";
import { m } from "framer-motion";
import type { Mod } from "@/lib/modrinth";

interface WheelDiscProps {
    mods: Mod[];
    selectedMod: Mod | null;
    isSpinning: boolean;
    rotation: number;
    wheelKey: number;
    wheelRef: RefObject<HTMLDivElement | null>;
    segmentAngle: number;
}

const getSegmentGeometry = (index: number, segmentAngle: number) => {
    const startAngle = index * segmentAngle - 90;
    const endAngle = (index + 1) * segmentAngle - 90;
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;
    const x1 = 100 + 95 * Math.cos(startRad);
    const y1 = 100 + 95 * Math.sin(startRad);
    const x2 = 100 + 95 * Math.cos(endRad);
    const y2 = 100 + 95 * Math.sin(endRad);
    const largeArc = segmentAngle > 180 ? 1 : 0;
    return {
        startAngle,
        endAngle,
        path: `M 100 100 L ${x1} ${y1} A 95 95 0 ${largeArc} 1 ${x2} ${y2} Z`,
    };
};

export default function WheelDisc({
                                      mods,
                                      selectedMod,
                                      isSpinning,
                                      rotation,
                                      wheelKey,
                                      wheelRef,
                                      segmentAngle,
                                  }: WheelDiscProps) {
    const selectedIndex = isSpinning
        ? -1
        : mods.findIndex((mod) => mod.name === selectedMod?.name);
    const selectedPath =
        selectedIndex >= 0
            ? getSegmentGeometry(selectedIndex, segmentAngle).path
            : null;

    return (
        <div className="relative flex items-center justify-center">
            <div
                className="absolute right-0 left-0 z-20 flex justify-center"
                style={{ top: "-24px" }}
            >
                <m.div
                    animate={isSpinning ? { y: [0, -5, 0] } : {}}
                    transition={{ duration: 0.3, repeat: isSpinning ? Infinity : 0 }}
                >
                    <div
                        className="h-0 w-0"
                        style={{
                            borderLeft: "20px solid transparent",
                            borderRight: "20px solid transparent",
                            borderTop: "40px solid #FFD700",
                            filter: "drop-shadow(0 4px 8px rgba(255,215,0,0.5))",
                        }}
                    />
                </m.div>
            </div>

            <m.div
                key={wheelKey}
                ref={wheelRef}
                className="relative h-72 w-72 md:h-96 md:w-96"
                animate={{ rotate: rotation }}
                transition={{ duration: 6, ease: [0.2, 0.8, 0.2, 1] }}
            >
                <svg viewBox="0 0 200 200" className="h-full w-full drop-shadow-2xl">
                    {mods.map((mod, index) => {
                        const { startAngle, endAngle, path } = getSegmentGeometry(
                            index,
                            segmentAngle
                        );
                        const midAngle = (((startAngle + endAngle) / 2) * Math.PI) / 180;
                        const iconSize = Math.max(16, Math.min(32, 400 / mods.length));
                        const iconRadius = Math.max(
                            50,
                            Math.min(65, 70 - mods.length * 0.5)
                        );
                        const iconX = 100 + iconRadius * Math.cos(midAngle);
                        const iconY = 100 + iconRadius * Math.sin(midAngle);
                        const iconRotation = (startAngle + endAngle) / 2 + 90;

                        return (
                            <g key={mod.name}>
                                <path d={path} fill={mod.color} stroke="#000" strokeWidth="3" />
                                {mod.iconUrl && (
                                    <image
                                        href={mod.iconUrl}
                                        x={iconX - iconSize / 2}
                                        y={iconY - iconSize / 2}
                                        width={iconSize}
                                        height={iconSize}
                                        transform={`rotate(${iconRotation}, ${iconX}, ${iconY})`}
                                        style={{ imageRendering: "pixelated" }}
                                    />
                                )}
                            </g>
                        );
                    })}
                    {selectedPath && (
                        <>
                            <defs>
                                <clipPath id="winner-clip">
                                    <path d={selectedPath} />
                                </clipPath>
                            </defs>
                            <path
                                d={selectedPath}
                                fill="none"
                                stroke="#FFD700"
                                strokeWidth="3"
                                clipPath="url(#winner-clip)"
                            />
                        </>
                    )}
                    <circle
                        cx="100"
                        cy="100"
                        r="20"
                        fill="#0A0A0A"
                        stroke="#FFD700"
                        strokeWidth="4"
                    />
                    <text
                        x="100"
                        y="100"
                        fill="#FFD700"
                        fontSize="10"
                        fontFamily="VT323, monospace"
                        textAnchor="middle"
                        dominantBaseline="middle"
                    >
                        SPIN
                    </text>
                </svg>
            </m.div>

            <div
                className="pointer-events-none absolute inset-0 rounded-full border-8 border-obsidian-800"
                style={{ boxShadow: "inset 0 0 30px rgba(0,0,0,0.5)" }}
            />
        </div>
    );
}