import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Shield, CheckCircle } from "lucide-react";

const questions = [
  { id: "visitors", text: "Did visitors enter the farm today?", riskWeight: 15 },
  { id: "footbath", text: "Are footbaths being used at entry points?", riskWeight: -10, inverted: true },
  { id: "wild_animals", text: "Were wild animals spotted near livestock?", riskWeight: 20 },
  { id: "new_animals", text: "Were new animals introduced recently?", riskWeight: 20 },
  { id: "quarantine", text: "Are new animals kept in quarantine?", riskWeight: -15, inverted: true },
  { id: "shared_equipment", text: "Was equipment shared with other farms?", riskWeight: 15 },
  { id: "dead_disposal", text: "Are dead animals disposed of properly?", riskWeight: -10, inverted: true },
  { id: "feed_storage", text: "Is feed stored properly and covered?", riskWeight: -10, inverted: true },
];

const Biosecurity = () => {
  const [answers, setAnswers] = useState<Record<string, boolean | null>>({});
  const [showResult, setShowResult] = useState(false);

  const allAnswered = questions.every(q => answers[q.id] !== undefined && answers[q.id] !== null);

  const calculateScore = () => {
    let score = 50; // baseline
    questions.forEach(q => {
      const answer = answers[q.id];
      if (answer === true) score += q.riskWeight;
      if (answer === false && q.inverted) score -= q.riskWeight; // not doing protective measure increases risk
    });
    return Math.max(0, Math.min(100, score));
  };

  const handleSubmit = () => {
    if (!allAnswered) {
      toast.error("Please answer all questions");
      return;
    }
    setShowResult(true);
    toast.success("Assessment complete!");
  };

  const score = calculateScore();
  const riskLevel = score < 30 ? "Low" : score < 60 ? "Medium" : "High";
  const riskColor = score < 30 ? "text-success" : score < 60 ? "text-warning" : "text-destructive";

  if (showResult) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        <PageHeader title="Risk Assessment" subtitle="Your biosecurity results" />
        <div className="bg-card rounded-2xl p-6 border border-border text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className={`text-5xl font-extrabold ${riskColor}`}>{score}</p>
            <p className="text-sm text-muted-foreground font-semibold">/100 — {riskLevel} Risk</p>
          </div>
          <div className="h-4 rounded-full bg-muted overflow-hidden">
            <div className={`h-full rounded-full transition-all ${score < 30 ? "bg-success" : score < 60 ? "bg-warning" : "bg-destructive"}`} style={{ width: `${score}%` }} />
          </div>
          <div className="text-left space-y-2 pt-4">
            <h3 className="font-bold text-sm text-foreground">Recommendations:</h3>
            {score >= 60 && <p className="text-xs text-muted-foreground">• Restrict all visitor access immediately</p>}
            {!answers.footbath && <p className="text-xs text-muted-foreground">• Set up footbaths at all entry points</p>}
            {answers.wild_animals && <p className="text-xs text-muted-foreground">• Improve fencing to prevent wild animal contact</p>}
            {answers.new_animals && !answers.quarantine && <p className="text-xs text-muted-foreground">• Quarantine all newly introduced animals</p>}
            {score < 30 && <p className="text-xs text-muted-foreground">• Great job! Continue current practices.</p>}
          </div>
          <Button onClick={() => { setShowResult(false); setAnswers({}); }} className="rounded-xl w-full mt-4">
            Retake Assessment
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <PageHeader title="Biosecurity Check" subtitle="Answer all questions honestly" />
      <div className="space-y-3">
        {questions.map((q, i) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="bg-card rounded-2xl p-4 border border-border"
          >
            <p className="text-sm font-semibold text-foreground mb-3">{q.text}</p>
            <div className="flex gap-2">
              {[true, false].map(val => (
                <button
                  key={String(val)}
                  onClick={() => setAnswers({ ...answers, [q.id]: val })}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    answers[q.id] === val
                      ? val ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {val ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <Button onClick={handleSubmit} disabled={!allAnswered} className="w-full rounded-xl h-12 text-base font-bold">
        Calculate Risk Score
      </Button>
    </motion.div>
  );
};

export default Biosecurity;
