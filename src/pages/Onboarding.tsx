import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Baby, ArrowRight } from "lucide-react";

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useUser();

  const handleSubmit = async () => {
    if (!name.trim() || !dob || !user) return;
    setLoading(true);
    try {
      await user.update({
        unsafeMetadata: {
          babyName: name.trim(),
          babyDob: dob,
          onboardingComplete: true
        }
      });
      setStep(2);
    } catch (error) {
      console.error("Failed to save baby data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnter = () => {
    navigate("/home");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6">
      {step === 0 && (
        <div className="animate-fade-in flex flex-col items-center gap-8 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary">
            <Baby className="h-10 w-10 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tight">
              First Year Dad
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Built for dads, by dads.
            </p>
          </div>
          <Button size="lg" onClick={() => setStep(1)} className="mt-4 gap-2 px-8">
            Get Started <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {step === 1 && (
        <div className="animate-fade-in w-full max-w-sm space-y-8">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold">Tell us about your baby</h2>
            <p className="mt-2 text-muted-foreground">We'll track their milestones together.</p>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Baby's name</Label>
              <Input
                id="name"
                placeholder="e.g. Jack"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 text-base"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dob">Date of birth</Label>
              <Input
                id="dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="h-12 text-base"
              />
            </div>
          </div>
          <Button
            size="lg"
            onClick={handleSubmit}
            disabled={!name.trim() || !dob || loading}
            className="w-full gap-2"
          >
            {loading ? "Saving..." : "Continue"} <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fade-in flex flex-col items-center gap-8 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-success">
            <span className="text-3xl">👶</span>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold">
              Welcome to dad mode, {name}.
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Let's make this first year count.
            </p>
          </div>
          <Button size="lg" onClick={handleEnter} className="mt-4 gap-2 px-8">
            Let's Go <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
