import { Plus, Search, HeartPulse } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const statusColors: Record<string, string> = {
  Healthy: "bg-success/10 text-success border-success/30",
  Sick: "bg-destructive/10 text-destructive border-destructive/30",
  "Under Treatment": "bg-warning/10 text-warning border-warning/30",
  Deceased: "bg-muted text-muted-foreground border-border",
};

const Livestock = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [newAnimal, setNewAnimal] = useState({ tag: "", type: "", breed: "", age: "", farm_id: "" });

  const { data: farms = [] } = useQuery({
    queryKey: ["farms"],
    queryFn: async () => {
      const { data, error } = await supabase.from("farms").select("id, name");
      if (error) throw error;
      return data;
    },
  });

  const { data: animals = [], isLoading } = useQuery({
    queryKey: ["livestock"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("livestock")
        .select("*, farms(name)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const addAnimal = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("livestock").insert({
        tag: newAnimal.tag,
        type: newAnimal.type,
        breed: newAnimal.breed || null,
        age: newAnimal.age || null,
        farm_id: newAnimal.farm_id,
        user_id: user!.id,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["livestock"] });
      setNewAnimal({ tag: "", type: "", breed: "", age: "", farm_id: "" });
      setOpen(false);
      toast.success("Animal added!");
    },
    onError: (e: any) => toast.error(e.message),
  });

  const handleAdd = () => {
    if (!newAnimal.tag || !newAnimal.type || !newAnimal.farm_id) {
      toast.error("Please fill required fields");
      return;
    }
    addAnimal.mutate();
  };

  const filtered = animals.filter(a =>
    a.tag.toLowerCase().includes(search.toLowerCase()) ||
    (a.breed && a.breed.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Livestock"
        subtitle={`${animals.length} animals registered`}
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="rounded-xl gap-1.5"><Plus className="w-4 h-4" /> Add</Button>
            </DialogTrigger>
            <DialogContent className="mx-4 rounded-2xl">
              <DialogHeader><DialogTitle>Add Animal</DialogTitle></DialogHeader>
              <div className="space-y-3 mt-2">
                <div>
                  <Label>Farm *</Label>
                  <Select value={newAnimal.farm_id} onValueChange={v => setNewAnimal({ ...newAnimal, farm_id: v })}>
                    <SelectTrigger className="rounded-xl mt-1"><SelectValue placeholder="Select farm" /></SelectTrigger>
                    <SelectContent>
                      {farms.map(f => (
                        <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Tag ID *</Label><Input placeholder="e.g. C-004" value={newAnimal.tag} onChange={e => setNewAnimal({ ...newAnimal, tag: e.target.value })} className="rounded-xl mt-1" /></div>
                <div>
                  <Label>Type *</Label>
                  <Select value={newAnimal.type} onValueChange={v => setNewAnimal({ ...newAnimal, type: v })}>
                    <SelectTrigger className="rounded-xl mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cattle">Cattle</SelectItem>
                      <SelectItem value="Poultry">Poultry</SelectItem>
                      <SelectItem value="Goats">Goats</SelectItem>
                      <SelectItem value="Sheep">Sheep</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Breed</Label><Input placeholder="e.g. Holstein" value={newAnimal.breed} onChange={e => setNewAnimal({ ...newAnimal, breed: e.target.value })} className="rounded-xl mt-1" /></div>
                <div><Label>Age</Label><Input placeholder="e.g. 2 yrs" value={newAnimal.age} onChange={e => setNewAnimal({ ...newAnimal, age: e.target.value })} className="rounded-xl mt-1" /></div>
                <Button onClick={handleAdd} disabled={addAnimal.isPending} className="w-full rounded-xl">
                  {addAnimal.isPending ? "Adding..." : "Add Animal"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search by tag or breed..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 rounded-xl" />
      </div>

      {isLoading ? (
        <div className="text-center text-muted-foreground py-10">Loading...</div>
      ) : (
        <div className="space-y-3">
          {filtered.map((animal, i) => (
            <motion.div
              key={animal.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="bg-card rounded-2xl p-4 border border-border flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <HeartPulse className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-foreground">{animal.tag}</span>
                  <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${statusColors[animal.health_status] || statusColors["Healthy"]}`}>
                    {animal.health_status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {animal.breed || "Unknown"} · {animal.type}{animal.age ? ` · ${animal.age}` : ""}
                </p>
              </div>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-10">No animals found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Livestock;
