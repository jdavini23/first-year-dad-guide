import { useState } from "react";
import { getBabyAgeWeeks } from "@/lib/store";
import { useUser } from "@clerk/react";
import { getTipForWeek } from "@/lib/tips";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/BottomNav";
import { ChevronLeft, ChevronRight, Lightbulb } from "lucide-react";

export default function Tips() {
  const { user } = useUser();
  const babyDob = user?.unsafeMetadata?.babyDob as string ?? "";
  const currentWeek = babyDob ? Math.max(1, Math.min(52, getBabyAgeWeeks(babyDob))) : 1;
  const [week, setWeek] = useState(currentWeek);
  const tip = getTipForWeek(week);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md px-5 pt-12">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Weekly Tips
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold">
            Dad's Survival Guide
          </h1>
        </div>

        <Card className="animate-fade-in border-none bg-primary text-primary-foreground shadow-lg">
          <CardContent className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/10">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider opacity-70">Week {week} of 52</p>
                <h2 className="font-display text-xl font-bold">{tip.title}</h2>
              </div>
            </div>
            <p className="leading-relaxed opacity-90">{tip.tip}</p>
          </CardContent>
        </Card>

        <div className="mt-6 flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setWeek(Math.max(1, week - 1))}
            disabled={week <= 1}
            className="gap-1"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </Button>
          <div className="flex flex-col items-center gap-1">
            <div className="h-2 w-24 overflow-hidden rounded-full bg-primary/20">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${(week / 52) * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground">Week {week} of 52</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setWeek(Math.min(52, week + 1))}
            disabled={week >= 52}
            className="gap-1"
          >
            Next <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {week !== currentWeek && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setWeek(currentWeek)}
            className="mt-4 w-full text-muted-foreground"
          >
            Jump to current week (Week {currentWeek})
          </Button>
        )}

        {/* Baby This Week */}
        <Card className="animate-fade-in mt-6 border-none bg-primary/80 text-primary-foreground shadow-lg">
          <CardContent className="p-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider opacity-70">
              👶 Baby This Week
            </p>
            <p className="text-sm leading-relaxed opacity-90">
              {tip.babyThisWeek}
            </p>
          </CardContent>
        </Card>
      </div>
      <BottomNav />
    </div>
  );
}
