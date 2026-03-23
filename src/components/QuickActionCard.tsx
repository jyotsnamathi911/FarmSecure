import { LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface QuickActionCardProps {
  icon: LucideIcon;
  label: string;
  description: string;
  to: string;
  variant?: "primary" | "accent";
}

const QuickActionCard = ({ icon: Icon, label, description, to, variant = "primary" }: QuickActionCardProps) => {
  const navigate = useNavigate();

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={() => navigate(to)}
      className={`flex items-center gap-4 p-4 rounded-2xl w-full text-left transition-shadow hover:shadow-md ${
        variant === "primary"
          ? "farm-gradient text-primary-foreground"
          : "amber-gradient text-accent-foreground"
      }`}
    >
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="font-bold text-sm">{label}</p>
        <p className="text-xs opacity-80">{description}</p>
      </div>
    </motion.button>
  );
};

export default QuickActionCard;
