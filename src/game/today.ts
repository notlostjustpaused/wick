export type DayMod = {
  label: string;
  ember: number;
  fuseAdd: number;
};

const MODS: DayMod[] = [
  { label: "Today the embers are worth 3 seconds.", ember: 3, fuseAdd: 0 },
  { label: "Today the embers are worth 6 seconds.", ember: 6, fuseAdd: 0 },
  { label: "Today every chamber has two extra seconds.", ember: 4, fuseAdd: 2 },
  { label: "Today every chamber is one second shorter.", ember: 4, fuseAdd: -1 },
];

function chicagoDay(now: Date) {
  const iso = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const [year, month, day] = iso.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

export function todayMod(now = new Date()): DayMod {
  const index = chicagoDay(now) % MODS.length;
  return MODS[index];
}
