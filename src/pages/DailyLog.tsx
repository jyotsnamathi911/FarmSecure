import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation } from "@tanstack/react-query";

const DailyLog = () => {
  const { user } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    farm_id: "",
    sickCount: "",
    deathCount: "",
    feedChange: "no",
    notes: "",
  });

  const { data: farms = [] } = useQuery({
    queryKey: ["farms"],
    queryFn: async () => {
      const { data, error } = await supabase.from("farms").select("id, name");
      if (error) throw error;
      return data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("daily_logs").insert({
        farm_id: form.farm_id,
        user_id: user!.id,
        sick_count: parseInt(form.sickCount),
        death_count: parseInt(form.deathCount),
        feed_change: form.feedChange,
        notes: form.notes || null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Daily log saved!");
    },
    onError: (e: any) => toast.error(e.message),
  });

  const handleSubmit = () => {
    if (!form.farm_id || !form.sickCount || !form.deathCount) {
      toast.error("Please fill all required fields");
      return;
    }
    saveMutation.mutate();
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-20 space-y-4"
      >
        <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-success" />
        </div>
        <h2 className="text-xl font-extrabold text-foreground">Log Saved!</h2>
        <p className="text-sm text-muted-foreground max-w-xs">Your daily health log has been recorded successfully.</p>
        <Button onClick={() => { setSubmitted(false); setForm({ farm_id: "", sickCount: "", deathCount: "", feedChange: "no", notes: "" }); }} className="rounded-xl mt-4">
          Log Another
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <PageHeader title="Daily Health Log" subtitle="Record today's observations" />

      <div className="bg-card rounded-2xl p-5 border border-border space-y-5">
        <div>
          <Label className="text-sm font-bold">Farm *</Label>
          <Select value={form.farm_id} onValueChange={v => setForm({ ...form, farm_id: v })}>
            <SelectTrigger className="rounded-xl mt-1.5"><SelectValue placeholder="Select farm" /></SelectTrigger>
            <SelectContent>
              {farms.map(f => (
                <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-bold">Sick Animals *</Label>
            <Input type="number" min="0" placeholder="0" value={form.sickCount} onChange={e => setForm({ ...form, sickCount: e.target.value })} className="rounded-xl mt-1.5 text-lg font-bold text-center" />
          </div>
          <div>
            <Label className="text-sm font-bold">Deaths *</Label>
            <Input type="number" min="0" placeholder="0" value={form.deathCount} onChange={e => setForm({ ...form, deathCount: e.target.value })} className="rounded-xl mt-1.5 text-lg font-bold text-center" />
          </div>
        </div>

        <div>
          <Label className="text-sm font-bold">Feed Changes?</Label>
          <Select value={form.feedChange} onValueChange={v => setForm({ ...form, feedChange: v })}>
            <SelectTrigger className="rounded-xl mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="no">No changes</SelectItem>
              <SelectItem value="new-feed">New feed introduced</SelectItem>
              <SelectItem value="reduced">Reduced feeding</SelectItem>
              <SelectItem value="increased">Increased feeding</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-bold">Notes</Label>
          <Textarea placeholder="Any observations, symptoms, or concerns..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="rounded-xl mt-1.5 min-h-[80px]" />
        </div>

        <Button onClick={handleSubmit} disabled={saveMutation.isPending} className="w-full rounded-xl h-12 text-base font-bold">
          {saveMutation.isPending ? "Saving..." : "Save Daily Log"}
        </Button>
      </div>
    </motion.div>
  );
};

export default DailyLog;
