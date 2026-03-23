import { AlertTriangle, Info } from "lucide-react";
import { motion } from "framer-motion";

interface AlertCardProps {
  type: "warning" | "info" | "danger";
  title: string;
  message: string;
  time?: string;
}

const styles = {
  warning: "bg-warning/10 border-warning/30 text-warning-foreground",
  info: "bg-primary/10 border-primary/30 text-foreground",
  danger: "bg-destructive/10 border-destructive/30 text-foreground",
};

const AlertCard = ({ type, title, message, time }: AlertCardProps) => {
  const Icon = type === "info" ? Info : AlertTriangle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 p-4 rounded-xl border ${styles[type]}`}
    >
      <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${type === "danger" ? "text-destructive" : type === "warning" ? "text-warning" : "text-primary"}`} />
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm">{title}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{message}</p>
        {time && <p className="text-[10px] text-muted-foreground mt-1">{time}</p>}
      </div>
    </motion.div>
  );
};

export default AlertCard;
