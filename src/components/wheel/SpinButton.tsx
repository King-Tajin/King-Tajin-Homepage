import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";

interface SpinButtonProps {
  isSpinning: boolean;
  canSpin: boolean;
  onSpin: () => void;
}

export default function SpinButton({
  isSpinning,
  canSpin,
  onSpin,
}: SpinButtonProps) {
  return (
    <motion.button
      onClick={onSpin}
      disabled={!canSpin}
      className={`relative mt-8 overflow-hidden ${canSpin ? "" : "cursor-not-allowed opacity-50"}`}
      style={{
        background: "#100010",
        border: "4px solid",
        borderImageSlice: 1,
        borderImageSource: "linear-gradient(180deg, #5000aa 0%, #28007c 100%)",
        padding: 0,
      }}
      whileHover={
        canSpin ? { scale: 1.05, boxShadow: "0 0 30px rgba(80,0,170,0.6)" } : {}
      }
      whileTap={canSpin ? { scale: 0.95 } : {}}
      animate={
        isSpinning
          ? {
              boxShadow: [
                "0 0 20px rgba(80,0,170,0.4)",
                "0 0 40px rgba(80,0,170,0.8)",
                "0 0 20px rgba(80,0,170,0.4)",
              ],
            }
          : {}
      }
      transition={
        isSpinning ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" } : {}
      }
    >
      {isSpinning && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(80,0,170,0.3), transparent)",
            }}
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
            style={{
              background:
                "radial-gradient(circle at center, rgba(80,0,170,0.2), transparent 70%)",
            }}
          />
        </>
      )}
      <span className="relative z-10 flex items-center gap-3 px-12 py-4 font-pixel text-2xl tracking-wider text-white">
        {isSpinning && (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="inline-block"
          >
            <RotateCw className="h-6 w-6" />
          </motion.span>
        )}
        {isSpinning ? "SPINNING..." : "SPIN THE WHEEL"}
        {isSpinning && (
          <motion.span
            animate={{ rotate: -360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="inline-block"
          >
            <RotateCw className="h-6 w-6" />
          </motion.span>
        )}
      </span>
    </motion.button>
  );
}
