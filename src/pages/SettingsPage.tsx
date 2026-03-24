import { useState } from "react";
import { useUser, UserButton } from "@clerk/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BottomNav } from "@/components/BottomNav";
import { toast } from "sonner";
import { Baby } from "lucide-react";

export default function SettingsPage() {
  const { user } = useUser();
  const [name, setName] = useState(user?.unsafeMetadata?.babyName as string ?? "");
  const [dob, setDob] = useState(user?.unsafeMetadata?.babyDob as string ?? "");

  const handleSave = async () => {
    if (!name.trim() || !dob || !user) return;
    try {
      await user.update({
        unsafeMetadata: {
          ...user.unsafeMetadata,
          babyName: name.trim(),
          babyDob: dob,
        }
      });
      toast.success("Settings saved!");
    } catch (error) {
      console.error("Failed to save settings:", error);
      toast.error("Failed to save settings.");
    }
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
          <CardContent className="flex flex-col items-center gap-3 p-5">
            <UserButton afterSignOutUrl="/sign-in" />
            <p className="text-center text-xs text-muted-foreground">
              Manage your account or sign out
            </p>
          </CardContent>
        </Card>
      </div>
      <BottomNav />
    </div>
  );
}
