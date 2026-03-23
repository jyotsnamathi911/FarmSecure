import { Plus, MapPin, Bug as Cow } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface Farm {
  id: string;
  name: string;
  type: string;
  location: string;
  livestockCount: number;
}

const initialFarms: Farm[] = [
  { id: "1", name: "Green Valley Farm", type: "Cattle", location: "Nairobi County", livestockCount: 150 },
  { id: "2", name: "Sunrise Poultry", type: "Poultry", location: "Kiambu County", livestockCount: 98 },
];

const Farms = () => {
  const [farms, setFarms] = useState<Farm[]>(initialFarms);
  const [open, setOpen] = useState(false);
  const [newFarm, setNewFarm] = useState({ name: "", type: "", location: "" });

  const handleAdd = () => {
    if (!newFarm.name || !newFarm.type || !newFarm.location) {
      toast.error("Please fill all fields");
      return;
    }
    setFarms([...farms, { ...newFarm, id: Date.now().toString(), livestockCount: 0 }]);
    setNewFarm({ name: "", type: "", location: "" });
    setOpen(false);
    toast.success("Farm added successfully!");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Farms"
        subtitle={`${farms.length} farms registered`}
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="rounded-xl gap-1.5">
                <Plus className="w-4 h-4" /> Add
              </Button>
            </DialogTrigger>
            <DialogContent className="mx-4 rounded-2xl">
              <DialogHeader>
                <DialogTitle>Add New Farm</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div>
                  <Label>Farm Name</Label>
                  <Input placeholder="e.g. Green Valley Farm" value={newFarm.name} onChange={e => setNewFarm({ ...newFarm, name: e.target.value })} className="rounded-xl mt-1" />
                </div>
                <div>
                  <Label>Farm Type</Label>
                  <Select value={newFarm.type} onValueChange={v => setNewFarm({ ...newFarm, type: v })}>
                    <SelectTrigger className="rounded-xl mt-1"><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cattle">Cattle</SelectItem>
                      <SelectItem value="Poultry">Poultry</SelectItem>
                      <SelectItem value="Goats">Goats</SelectItem>
                      <SelectItem value="Sheep">Sheep</SelectItem>
                      <SelectItem value="Pigs">Pigs</SelectItem>
                      <SelectItem value="Mixed">Mixed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Location</Label>
                  <Input placeholder="e.g. Nairobi County" value={newFarm.location} onChange={e => setNewFarm({ ...newFarm, location: e.target.value })} className="rounded-xl mt-1" />
                </div>
                <Button onClick={handleAdd} className="w-full rounded-xl">Add Farm</Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="space-y-3">
        {farms.map((farm, i) => (
          <motion.div
            key={farm.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-2xl p-4 border border-border"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-foreground">{farm.name}</h3>
                <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" /> {farm.location}
                </div>
              </div>
              <span className="text-xs font-semibold bg-primary/10 text-primary px-2.5 py-1 rounded-full">{farm.type}</span>
            </div>
            <div className="flex items-center gap-1.5 mt-3 text-sm text-muted-foreground">
              <Cow className="w-4 h-4" />
              <span className="font-semibold">{farm.livestockCount}</span> head
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Farms;
