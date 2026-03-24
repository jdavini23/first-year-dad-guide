import { useState, useRef } from "react";
import { getMilestones, saveMilestones, type MilestoneData } from "@/lib/store";
import { useUser } from "@clerk/react";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { BottomNav } from "@/components/BottomNav";
import { Camera, Check, X, Download } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function Milestones() {
  const [milestones, setMilestones] = useState<MilestoneData[]>(getMilestones());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const directFileRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { user } = useUser();
  const babyName = user?.unsafeMetadata?.babyName as string ?? "";

  const toggleMilestone = (id: string) => {
    const updated = milestones.map((m) =>
      m.id === id
        ? { ...m, completed: !m.completed, completedDate: !m.completed ? new Date().toISOString() : undefined }
        : m
    );
    setMilestones(updated);
    saveMilestones(updated);
  };

  const removePhoto = (id: string) => {
    const updated = milestones.map((m) =>
      m.id === id ? { ...m, photoUrl: undefined, caption: undefined } : m
    );
    setMilestones(updated);
    saveMilestones(updated);
    toast.success("Photo removed!");
  };

  const handleDirectPhoto = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      const updated = milestones.map((m) =>
        m.id === id ? { ...m, photoUrl: url } : m
      );
      setMilestones(updated);
      saveMilestones(updated);
      toast.success("Photo added!");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handlePhotoClick = (id: string) => {
    setEditingId(id);
    const m = milestones.find((m) => m.id === id);
    setCaption(m?.caption || "");
    setPhotoPreview(m?.photoUrl || null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const savePhoto = () => {
    if (!editingId) return;
    const updated = milestones.map((m) =>
      m.id === editingId ? { ...m, photoUrl: photoPreview || undefined, caption } : m
    );
    setMilestones(updated);
    saveMilestones(updated);
    setEditingId(null);
    setPhotoPreview(null);
    setCaption("");
    toast.success("Photo saved!");
  };

  const generateShareImage = (milestone: MilestoneData) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = 600;
    canvas.height = 400;
    ctx.fillStyle = "#1B2A4A";
    ctx.fillRect(0, 0, 600, 400);
    ctx.fillStyle = "#D4A574";
    ctx.fillRect(0, 0, 600, 6);
    ctx.fillStyle = "#D4A574";
    ctx.font = "bold 14px Inter, sans-serif";
    ctx.fillText("FIRST YEAR DAD", 40, 50);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 32px Inter, sans-serif";
    ctx.fillText(milestone.title, 40, 110);
    ctx.fillStyle = "#D4A574";
    ctx.font = "20px Inter, sans-serif";
    ctx.fillText(babyName, 40, 150);
    if (milestone.completedDate) {
      ctx.fillStyle = "#8899AA";
      ctx.font = "16px Inter, sans-serif";
      ctx.fillText(formatDate(milestone.completedDate), 40, 185);
    }
    if (milestone.caption) {
      ctx.fillStyle = "#CCCCCC";
      ctx.font = "italic 16px Inter, sans-serif";
      ctx.fillText(`"${milestone.caption}"`, 40, 350);
    }
    if (milestone.photoUrl) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(400, 80, 160, 160, 12);
        ctx.clip();
        ctx.drawImage(img, 400, 80, 160, 160);
        ctx.restore();
        downloadCanvas(canvas, milestone.title);
      };
      img.src = milestone.photoUrl;
    } else {
      downloadCanvas(canvas, milestone.title);
    }
  };

  const downloadCanvas = (canvas: HTMLCanvasElement, title: string) => {
    const link = document.createElement("a");
    link.download = `${title.replace(/\s+/g, "-").toLowerCase()}-milestone.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    toast.success("Milestone card downloaded!");
  };

  const incomplete = milestones.filter((m) => !m.completed);
  const completed = milestones.filter((m) => m.completed);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-md px-5 pt-12">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Milestones
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold">
            {babyName}'s Firsts
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {completed.length} of {milestones.length} completed
          </p>
        </div>

        {/* Incomplete */}
        <div className="space-y-3">
          {incomplete.map((m) => (
            <Card key={m.id} className="animate-fade-in border transition-all">
              <CardContent className="flex items-start gap-3 p-4">
                <Checkbox
                  checked={m.completed}
                  onCheckedChange={() => toggleMilestone(m.id)}
                  className="mt-1"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold">{m.title}</h3>
                  <p className="text-sm text-muted-foreground">{m.description}</p>
                </div>
                {m.photoUrl && (
                  <div className="relative shrink-0">
                    <img
                      src={m.photoUrl}
                      alt={m.title}
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                    <button
                      onClick={() => removePhoto(m.id)}
                      className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-destructive-foreground"
                    >
                      <X className="h-2.5 w-2.5" />
                    </button>
                  </div>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => directFileRefs.current[m.id]?.click()}
                  className="shrink-0"
                >
                  <Camera className="h-4 w-4" />
                </Button>
                <input
                  ref={(el) => { directFileRefs.current[m.id] = el; }}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => handleDirectPhoto(m.id, e)}
                />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Completed */}
        {completed.length > 0 && (
          <div className="mt-8">
            <h2 className="font-display mb-3 text-lg font-semibold text-muted-foreground">
              Completed
            </h2>
            <div className="space-y-3">
              {completed.map((m) => (
                <Card key={m.id} className="animate-fade-in border border-success/20 bg-success/5 transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={m.completed}
                        onCheckedChange={() => toggleMilestone(m.id)}
                        className="mt-1"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display font-semibold">{m.title}</h3>
                          <Badge variant="secondary" className="text-xs bg-success/20 text-success">
                            <Check className="mr-1 h-3 w-3" /> Done
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{m.description}</p>
                        {m.completedDate && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            Completed {formatDate(m.completedDate)}
                          </p>
                        )}
                        {m.caption && (
                          <p className="mt-1 text-sm italic text-muted-foreground">"{m.caption}"</p>
                        )}
                      </div>
                      {m.photoUrl && (
                        <div className="relative shrink-0">
                          <img
                            src={m.photoUrl}
                            alt={m.title}
                            className="h-14 w-14 rounded-lg object-cover"
                          />
                          <button
                            onClick={() => removePhoto(m.id)}
                            className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-destructive-foreground"
                          >
                            <X className="h-2.5 w-2.5" />
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handlePhotoClick(m.id)}
                        className="text-xs"
                      >
                        <Camera className="mr-1 h-3 w-3" /> Photo
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => generateShareImage(m)}
                        className="text-xs"
                      >
                        <Download className="mr-1 h-3 w-3" /> Share Card
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Photo Dialog */}
      <Dialog open={!!editingId} onOpenChange={(open) => !open && setEditingId(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display">Add a Photo</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {photoPreview ? (
              <div className="relative">
                <img src={photoPreview} alt="Preview" className="w-full rounded-lg object-cover" />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2 bg-background/80"
                  onClick={() => setPhotoPreview(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex h-40 w-full items-center justify-center rounded-lg border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <div className="text-center">
                  <Camera className="mx-auto mb-2 h-8 w-8" />
                  <p className="text-sm">Tap to add photo</p>
                </div>
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            <Textarea
              placeholder="Write a caption..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="resize-none"
            />
            <Button onClick={savePhoto} className="w-full">
              Save
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <canvas ref={canvasRef} className="hidden" />
      <BottomNav />
    </div>
  );
}
