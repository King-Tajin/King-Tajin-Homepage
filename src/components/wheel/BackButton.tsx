import { m } from "framer-motion";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  onBack: () => void;
  className?: string;
}

export default function BackButton({
  onBack,
  className = "",
}: BackButtonProps) {
  return (
    <m.button
      type="button"
      onClick={onBack}
      className={`pixel-border-sm flex items-center gap-2 bg-obsidian-800 px-4 py-2 text-crown-gold transition-colors hover:bg-obsidian-700 ${className}`}
      whileHover={{ x: -4 }}
    >
      <ArrowLeft className="h-5 w-5" />
      <span className="font-pixel text-sm">BACK</span>
    </m.button>
  );
}
