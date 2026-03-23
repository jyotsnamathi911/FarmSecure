import { Warehouse, Bug as Cow, ClipboardList, Shield, HeartPulse, Skull, Activity, LogOut } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import QuickActionCard from "@/components/QuickActionCard";
import AlertCard from "@/components/AlertCard";
import StatCard from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

const Dashboard = () => {
  const { user, signOut } = useAuth();

  const { data: stats } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      const [livestockRes, logsRes, alertsRes, riskRes] = await Promise.all([
        supabase.from("livestock").select("id", { count: "exact", head: true }),
        supabase.from("daily_logs").select("sick_count, death_count").gte("log_date", new Date(Date.now() - 7 * 86400000).toISOString().split("T")[0]),
        supabase.from("alerts").select("*").eq("is_read", false).order("created_at", { ascending: false }).limit(5),
        supabase.from("risk_assessments").select("score").order("created_at", { ascending: false }).limit(1),
      ]);

      const totalHead = livestockRes.count || 0;
      const logs = logsRes.data || [];
      const todaySick = logs.reduce((sum, l) => sum + (l.sick_count || 0), 0);
      const weekDeaths = logs.reduce((sum, l) => sum + (l.death_count || 0), 0);
      const alerts = alertsRes.data || [];
      const riskScore = riskRes.data?.[0]?.score ?? null;

      return { totalHead, todaySick, weekDeaths, alerts, riskScore };
    },
  });

  const { totalHead = 0, todaySick = 0, weekDeaths = 0, alerts = [], riskScore = null } = stats || {};
  const riskLevel = riskScore === null ? "N/A" : riskScore < 30 ? "Low" : riskScore < 60 ? "Medium" : "High";

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <PageHeader title="Good morning! 🌾" subtitle="Your farm overview for today" />
        <Button variant="ghost" size="icon" onClick={signOut} className="text-muted-foreground">
          <LogOut className="w-5 h-5" />
        </Button>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-3 gap-3">
        <StatCard icon={Cow} label="Total Head" value={totalHead} />
        <StatCard icon={HeartPulse} label="Sick (7d)" value={todaySick} />
        <StatCard icon={Skull} label="Deaths (7d)" value={weekDeaths} />
      </motion.div>

      {alerts.length > 0 && (
        <motion.div variants={item} className="space-y-3">
          <h2 className="text-base font-bold text-foreground">⚡ Alerts</h2>
          {alerts.map((alert: any) => (
            <AlertCard
              key={alert.id}
              type={alert.type === "danger" ? "danger" : "warning"}
              title={alert.title}
              message={alert.message}
              time={new Date(alert.created_at).toLocaleDateString()}
            />
          ))}
        </motion.div>
      )}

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

      {riskScore !== null && (
        <motion.div variants={item} className="bg-card rounded-2xl p-5 border border-border">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-foreground">Risk Score</h2>
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div className="flex items-end gap-3">
            <span className={`text-4xl font-extrabold ${riskScore < 30 ? "text-success" : riskScore < 60 ? "text-warning" : "text-destructive"}`}>{riskScore}</span>
            <span className="text-sm text-muted-foreground font-semibold mb-1">/100 — {riskLevel} Risk</span>
          </div>
          <div className="mt-3 h-3 rounded-full bg-muted overflow-hidden">
            <div className={`h-full rounded-full transition-all ${riskScore < 30 ? "bg-success" : riskScore < 60 ? "bg-warning" : "bg-destructive"}`} style={{ width: `${riskScore}%` }} />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Dashboard;
