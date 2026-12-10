import { useState, useEffect } from "react";
import { m } from "framer-motion";
import {
  Send,
  CheckCircle,
  AlertCircle,
  ThumbsUp,
  ThumbsDown,
  ArrowLeft,
} from "lucide-react";
import type { Sentiment } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

interface FeedbackFormProps {
  sentiment?: Sentiment;
  onBack?: () => void;
}

const MESSAGE_LIMIT = 15000;
const EMAIL_LIMIT = 254;

const CATEGORIES = [
  { value: "mod-feedback", label: "Mod Feedback" },
  { value: "bug-report", label: "Bug Report" },
  { value: "feature-request", label: "Feature Request" },
  { value: "general", label: "General Feedback" },
];

const SENTIMENTS = [
  {
    value: "positive" as const,
    label: "Positive",
    Icon: ThumbsUp,
    activeBox: "bg-tajin-lime/20 border-tajin-lime",
    activeText: "text-tajin-lime",
  },
  {
    value: "negative" as const,
    label: "Negative",
    Icon: ThumbsDown,
    activeBox: "bg-tajin-red/20 border-tajin-red",
    activeText: "text-tajin-red",
  },
];

const labelClass = "block font-pixel text-sm text-crown-amber mb-2";
const fieldClass =
  "w-full bg-obsidian-700 border-2 border-obsidian-500 focus:border-crown-gold text-gray-300 font-code p-3 outline-hidden transition-colors";

export default function FeedbackForm({ sentiment, onBack }: FeedbackFormProps) {
  const [formData, setFormData] = useState({
    sentiment: sentiment ?? "",
    category: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const messageRemaining = MESSAGE_LIMIT - formData.message.length;
  const messageCounterColor =
    messageRemaining <= 0
      ? "#f87171"
      : messageRemaining <= 500
        ? "#fbbf24"
        : "#6b7280";
  const isSubmitting = status === "submitting";

  useEffect(() => {
    if (status !== "success" || !onBack) return;
    const timer = setTimeout(onBack, 2000);
    return () => clearTimeout(timer);
  }, [status, onBack]);

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.sentiment || !formData.category || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        setStatus("success");
        return;
      }
    } catch {
      setStatus("error");
      setErrorMessage("Failed to send feedback. Please try again.");
      return;
    }

    setStatus("error");
    setErrorMessage("Failed to send feedback. Please try again.");
  };

  if (status === "success") {
    return (
      <div className="min-h-dvh bg-obsidian-900 block-pattern flex items-center justify-center p-4">
        <m.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full"
        >
          <div className="bg-obsidian-800 border-4 border-tajin-lime p-8 text-center">
            <m.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <CheckCircle className="w-16 h-16 text-tajin-lime mx-auto mb-4" />
            </m.div>
            <h2 className="font-royal text-2xl text-crown-gold mb-2">
              Feedback Received!
            </h2>
            <p className="font-code text-gray-400">
              Thank you for helping make King Tajin better!
            </p>
          </div>
        </m.div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-obsidian-900 block-pattern flex items-center justify-center p-4">
      <m.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-2xl w-full"
      >
        <div className="bg-obsidian-800 border-4 border-crown-gold p-8 md:p-12 relative">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="absolute top-4 left-4 text-gray-500 hover:text-crown-gold transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-code text-sm">Back</span>
            </button>
          )}

          <div className="text-center mb-8">
            <h1 className="font-royal text-4xl font-bold text-crown-gold crown-glow mb-2">
              Feedback Form
            </h1>
          </div>

          <div className="space-y-6">
            <div>
              <p
                id="feedback-type-label"
                className="font-pixel text-sm text-crown-amber mb-3"
              >
                FEEDBACK TYPE *
              </p>
              <div
                role="radiogroup"
                aria-labelledby="feedback-type-label"
                className="grid grid-cols-2 gap-4"
              >
                {SENTIMENTS.map(
                  ({ value, label, Icon, activeBox, activeText }) => {
                    const isActive = formData.sentiment === value;
                    return (
                      <m.button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => updateField("sentiment", value)}
                        className={`p-4 border-2 transition-colors ${
                          isActive
                            ? activeBox
                            : "bg-obsidian-700 border-obsidian-500 hover:border-crown-gold"
                        }`}
                      >
                        <Icon
                          className={`w-8 h-8 mx-auto mb-2 ${
                            isActive ? activeText : "text-gray-500"
                          }`}
                        />
                        <span
                          className={`font-code text-sm ${
                            isActive ? activeText : "text-gray-400"
                          }`}
                        >
                          {label}
                        </span>
                      </m.button>
                    );
                  }
                )}
              </div>
            </div>

            <div>
              <label htmlFor="feedback-category" className={labelClass}>
                CATEGORY *
              </label>
              <select
                id="feedback-category"
                value={formData.category}
                onChange={(e) => updateField("category", e.target.value)}
                className={fieldClass}
              >
                <option value="">Select a category...</option>
                {CATEGORIES.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="feedback-email" className={labelClass}>
                EMAIL (OPTIONAL)
              </label>
              <input
                id="feedback-email"
                type="email"
                value={formData.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="your.email@example.com"
                maxLength={EMAIL_LIMIT}
                className={`${fieldClass} placeholder:text-gray-600`}
              />
              <p className="text-xs text-gray-500 font-code mt-1">
                Only if you want a response
              </p>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label
                  htmlFor="feedback-message"
                  className="font-pixel text-sm text-crown-amber"
                >
                  YOUR FEEDBACK *
                </label>
                <span
                  className="font-code text-xs tabular-nums"
                  style={{ color: messageCounterColor }}
                >
                  {messageRemaining.toLocaleString()} left
                </span>
              </div>
              <textarea
                id="feedback-message"
                value={formData.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Tell us what's on your mind..."
                rows={6}
                maxLength={MESSAGE_LIMIT}
                className={`${fieldClass} placeholder:text-gray-600 resize-none`}
              />
            </div>

            {status === "error" && (
              <m.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-tajin-red/10 border-l-4 border-tajin-red flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-tajin-red shrink-0 mt-0.5" />
                <p className="font-code text-sm text-gray-300">
                  {errorMessage}
                </p>
              </m.div>
            )}

            <m.button
              type="button"
              disabled={isSubmitting}
              onClick={handleSubmit}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              className={`w-full py-4 font-pixel text-lg flex items-center justify-center gap-3 transition-colors ${
                isSubmitting
                  ? "bg-obsidian-600 border-obsidian-500 text-gray-500 cursor-not-allowed"
                  : "bg-crown-gold border-crown-amber text-obsidian-900 hover:bg-crown-amber border-2"
              }`}
            >
              {isSubmitting ? (
                <>
                  <m.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <Send className="w-5 h-5" />
                  </m.div>
                  SENDING...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  SEND FEEDBACK
                </>
              )}
            </m.button>
          </div>

          <div className="mt-8 pt-6 border-t-2 border-obsidian-700">
            <p className="text-center font-code text-xs text-gray-500">
              Your feedback helps shape the future of King Tajin mods
            </p>
          </div>
        </div>
      </m.div>
    </div>
  );
}
