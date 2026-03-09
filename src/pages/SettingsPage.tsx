import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBabyData, setBabyData } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BottomNav } from "@/components/BottomNav";
import { toast } from "sonner";
import { Baby } from "lucide-react";

export default function SettingsPage() {
  const baby = getBabyData();
  const navigate = useNavigate();
  const [name, setName] = useState(baby?.name || "");
  const [dob, setDob] = useState(baby?.dob || "");

  const handleSave = () => {
    if (!name.trim() || !dob) return;
    setBabyData({ name: name.trim(), dob });
    toast.success("Settings saved!");
  };

  const handleReset = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md px-5 pt-12">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Settings
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold">Your Info</h1>
        </div>

        <Card className="mb-6">
          <CardContent className="space-y-4 p-5">
            <div className="flex items-center gap-3 pb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Baby className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold">Baby Details</h3>
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Baby's name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dob">Date of birth</Label>
              <Input
                id="dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="h-12"
              />
            </div>
            <Button onClick={handleSave} className="w-full">
              Save Changes
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <Button
              variant="destructive"
              onClick={handleReset}
              className="w-full"
            >
              Reset All Data
            </Button>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              This will clear all milestones and settings.
            </p>
          </CardContent>
        </Card>
      </div>
      <BottomNav />
    </div>
  );
}
