import { Sparkles } from "lucide-react";

const colorMap = {
  purple: "text-brand-purple bg-brand-purple-bg",
  yellow: "text-amber-600 bg-amber-50",
  green: "text-emerald-600 bg-emerald-50",
  pink: "text-pink-600 bg-pink-50",
};

export default function SectionLabel({ label, color = "purple" }) {
  return (
    <span className={`tag-pill text-lg ${colorMap[color]}`}>
      <Sparkles className="w-5 h-5" />
      {label}
    </span>
  );
}