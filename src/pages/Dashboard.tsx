import { Warehouse, Bug as Cow, ClipboardList, Shield, HeartPulse, Skull, Activity } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import QuickActionCard from "@/components/QuickActionCard";
import AlertCard from "@/components/AlertCard";
import StatCard from "@/components/StatCard";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

const Dashboard = () => {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <PageHeader title="Good morning! 🌾" subtitle="Your farm overview for today" />
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-3 gap-3">
        <StatCard icon={Cow} label="Total Head" value={248} />
        <StatCard icon={HeartPulse} label="Sick Today" value={3} />
        <StatCard icon={Skull} label="Deaths (7d)" value={1} />
      </motion.div>

      {/* Alerts */}
      <motion.div variants={item} className="space-y-3">
        <h2 className="text-base font-bold text-foreground">⚡ Alerts</h2>
        <AlertCard
          type="danger"
          title="High Mortality Alert"
          message="Farm B reported 2 deaths in 24 hours. Immediate check recommended."
          time="2 hours ago"
        />
        <AlertCard
          type="warning"
          title="Biosecurity Risk: Medium"
          message="Farm A risk score increased to 65/100. Review checklist."
          time="5 hours ago"
        />
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={item} className="space-y-3">
        <h2 className="text-base font-bold text-foreground">Quick Actions</h2>
        <QuickActionCard
          icon={ClipboardList}
          label="Log Daily Health"
          description="Record today's sick count, deaths & notes"
          to="/daily-log"
          variant="primary"
        />
        <QuickActionCard
          icon={Shield}
          label="Run Biosecurity Check"
          description="Complete your risk assessment checklist"
          to="/biosecurity"
          variant="accent"
        />
      </motion.div>

      {/* Risk Score */}
      <motion.div variants={item} className="bg-card rounded-2xl p-5 border border-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-foreground">Risk Score</h2>
          <Activity className="w-5 h-5 text-primary" />
        </div>
        <div className="flex items-end gap-3">
          <span className="text-4xl font-extrabold text-warning">65</span>
          <span className="text-sm text-muted-foreground font-semibold mb-1">/100 — Medium Risk</span>
        </div>
        <div className="mt-3 h-3 rounded-full bg-muted overflow-hidden">
          <div className="h-full rounded-full bg-warning transition-all" style={{ width: "65%" }} />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
