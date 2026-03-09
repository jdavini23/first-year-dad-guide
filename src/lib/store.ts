export interface BabyData {
  name: string;
  dob: string; // ISO date string
}

export interface MilestoneData {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  completedDate?: string;
  photoUrl?: string;
  caption?: string;
}

const BABY_KEY = "firstyeardad_baby";
const MILESTONES_KEY = "firstyeardad_milestones";
const ONBOARDED_KEY = "firstyeardad_onboarded";

export function getBabyData(): BabyData | null {
  const data = localStorage.getItem(BABY_KEY);
  return data ? JSON.parse(data) : null;
}

export function setBabyData(data: BabyData) {
  localStorage.setItem(BABY_KEY, JSON.stringify(data));
}

export function isOnboarded(): boolean {
  return localStorage.getItem(ONBOARDED_KEY) === "true";
}

export function setOnboarded() {
  localStorage.setItem(ONBOARDED_KEY, "true");
}

export function getMilestones(): MilestoneData[] {
  const data = localStorage.getItem(MILESTONES_KEY);
  if (data) return JSON.parse(data);
  return getDefaultMilestones();
}

export function saveMilestones(milestones: MilestoneData[]) {
  localStorage.setItem(MILESTONES_KEY, JSON.stringify(milestones));
}

export function getDefaultMilestones(): MilestoneData[] {
  return [
    { id: "1", title: "First Smile", description: "That gummy grin that makes everything worth it.", completed: false },
    { id: "2", title: "First Laugh", description: "The sound you'll never get tired of hearing.", completed: false },
    { id: "3", title: "Holds Head Up", description: "Neck muscles getting strong — little warrior.", completed: false },
    { id: "4", title: "Rolls Over", description: "One direction down, world domination next.", completed: false },
    { id: "5", title: "Grabs a Toy", description: "Hand-eye coordination unlocked.", completed: false },
    { id: "6", title: "Sits Up Unassisted", description: "No more propping up with pillows.", completed: false },
    { id: "7", title: "First Solid Food", description: "Welcome to the mess. It only gets worse.", completed: false },
    { id: "8", title: "First Tooth", description: "Tiny and sharp. Watch your fingers.", completed: false },
    { id: "9", title: "Crawls", description: "Time to baby-proof everything. Seriously, everything.", completed: false },
    { id: "10", title: "Says 'Dada'", description: "Doesn't matter if they meant it. You won.", completed: false },
    { id: "11", title: "Says 'Mama'", description: "Fair play. She earned it too.", completed: false },
    { id: "12", title: "Claps Hands", description: "Standing ovation for just existing.", completed: false },
    { id: "13", title: "Waves Bye-Bye", description: "Social skills: loading.", completed: false },
    { id: "14", title: "Pulls to Stand", description: "Furniture is now a climbing gym.", completed: false },
    { id: "15", title: "First Steps", description: "Tiny steps, giant leap for dadkind.", completed: false },
    { id: "16", title: "Sleeps Through the Night", description: "The holy grail. You made it.", completed: false },
    { id: "17", title: "First Bath (Enjoyed It)", description: "No screaming this time. Progress.", completed: false },
    { id: "18", title: "Recognizes Their Name", description: "They know who they are. Mostly.", completed: false },
    { id: "19", title: "First Playdate", description: "Parallel play counts. It's a thing.", completed: false },
    { id: "20", title: "First Birthday", description: "You survived year one. Legend.", completed: false },
  ];
}

export function getBabyAgeWeeks(dob: string): number {
  const birth = new Date(dob);
  const now = new Date();
  const diffMs = now.getTime() - birth.getTime();
  return Math.floor(diffMs / (7 * 24 * 60 * 60 * 1000));
}

export function getBabyAgeMonths(dob: string): number {
  const birth = new Date(dob);
  const now = new Date();
  const months = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());
  return Math.max(0, months);
}

export function getProgressToFirstBirthday(dob: string): number {
  const birth = new Date(dob);
  const now = new Date();
  const firstBirthday = new Date(birth);
  firstBirthday.setFullYear(firstBirthday.getFullYear() + 1);
  const total = firstBirthday.getTime() - birth.getTime();
  const elapsed = now.getTime() - birth.getTime();
  return Math.min(100, Math.max(0, (elapsed / total) * 100));
}
