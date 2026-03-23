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

interface Animal {
  id: string;
  tag: string;
  type: string;
  breed: string;
  age: string;
  status: "healthy" | "sick" | "under_treatment" | "deceased";
  farm: string;
}

const statusColors: Record<Animal["status"], string> = {
  healthy: "bg-success/10 text-success border-success/30",
  sick: "bg-destructive/10 text-destructive border-destructive/30",
  under_treatment: "bg-warning/10 text-warning border-warning/30",
  deceased: "bg-muted text-muted-foreground border-border",
};

const statusLabels: Record<Animal["status"], string> = {
  healthy: "Healthy",
  sick: "Sick",
  under_treatment: "In Treatment",
  deceased: "Deceased",
};

const initialAnimals: Animal[] = [
  { id: "1", tag: "C-001", type: "Cattle", breed: "Holstein", age: "3 yrs", status: "healthy", farm: "Green Valley Farm" },
  { id: "2", tag: "C-002", type: "Cattle", breed: "Angus", age: "2 yrs", status: "sick", farm: "Green Valley Farm" },
  { id: "3", tag: "P-001", type: "Poultry", breed: "Layer Hen", age: "8 mo", status: "healthy", farm: "Sunrise Poultry" },
  { id: "4", tag: "C-003", type: "Cattle", breed: "Jersey", age: "4 yrs", status: "under_treatment", farm: "Green Valley Farm" },
];

const Livestock = () => {
  const [animals, setAnimals] = useState<Animal[]>(initialAnimals);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [newAnimal, setNewAnimal] = useState({ tag: "", type: "", breed: "", age: "", farm: "" });

  const filtered = animals.filter(a =>
    a.tag.toLowerCase().includes(search.toLowerCase()) ||
    a.breed.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    if (!newAnimal.tag || !newAnimal.type || !newAnimal.breed) {
      toast.error("Please fill required fields");
      return;
    }
    setAnimals([...animals, { ...newAnimal, id: Date.now().toString(), status: "healthy" }]);
    setNewAnimal({ tag: "", type: "", breed: "", age: "", farm: "" });
    setOpen(false);
    toast.success("Animal added!");
  };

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
                <div><Label>Tag ID</Label><Input placeholder="e.g. C-004" value={newAnimal.tag} onChange={e => setNewAnimal({ ...newAnimal, tag: e.target.value })} className="rounded-xl mt-1" /></div>
                <div>
                  <Label>Type</Label>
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
                <Button onClick={handleAdd} className="w-full rounded-xl">Add Animal</Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search by tag or breed..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 rounded-xl" />
      </div>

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
                <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${statusColors[animal.status]}`}>
                  {statusLabels[animal.status]}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{animal.breed} · {animal.type} · {animal.age}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Livestock;
