import { useNavigate } from "react-router-dom";
import { getBabyData, getBabyAgeWeeks, getBabyAgeMonths, getProgressToFirstBirthday } from "@/lib/store";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Lightbulb } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

export default function Home() {
  const navigate = useNavigate();
  const baby = getBabyData();

  if (!baby) {
    navigate("/");
    return null;
  }

  const weeks = getBabyAgeWeeks(baby.dob);
  const months = getBabyAgeMonths(baby.dob);
  const progress = getProgressToFirstBirthday(baby.dob);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md px-5 pt-12">
        {/* Header */}
        <div className="animate-fade-in mb-8">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Dashboard
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold">
            {baby.name}
          </h1>
        </div>

        {/* Age Card */}
        <Card className="animate-fade-in mb-6 border-none bg-primary text-primary-foreground shadow-lg" style={{ animationDelay: "0.1s" }}>
          <CardContent className="p-6">
            <div className="flex items-baseline gap-4">
              <div>
                <p className="text-4xl font-bold font-display">{weeks}</p>
                <p className="text-sm opacity-80">weeks old</p>
              </div>
              <div className="h-10 w-px bg-primary-foreground/20" />
              <div>
                <p className="text-4xl font-bold font-display">{months}</p>
                <p className="text-sm opacity-80">months old</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress */}
        <div className="animate-fade-in mb-8" style={{ animationDelay: "0.2s" }}>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">First birthday progress</span>
            <span className="font-semibold">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* CTA Cards */}
        <div className="grid gap-4">
          <Card
            className="animate-fade-in cursor-pointer border-2 border-transparent transition-all hover:border-secondary hover:shadow-md"
            style={{ animationDelay: "0.3s" }}
            onClick={() => navigate("/milestones")}
          >
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary">
                <Trophy className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg">View Milestones</h3>
                <p className="text-sm text-muted-foreground">Track {baby.name}'s firsts</p>
              </div>
            </CardContent>
          </Card>

          <Card
            className="animate-fade-in cursor-pointer border-2 border-transparent transition-all hover:border-accent hover:shadow-md"
            style={{ animationDelay: "0.4s" }}
            onClick={() => navigate("/tips")}
          >
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-success">
                <Lightbulb className="h-6 w-6 text-success-foreground" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg">This Week's Tip</h3>
                <p className="text-sm text-muted-foreground">Week {Math.max(1, Math.min(52, weeks))} survival guide</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
