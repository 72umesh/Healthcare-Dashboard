export const toISO = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const fromISO = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const addDays = (iso, n) => {
  const d = fromISO(iso);
  d.setDate(d.getDate() + n);
  return toISO(d);
};

export const startOfWeek = (iso) => addDays(iso, -((fromISO(iso).getDay() + 6) % 7));

export const format = (iso, options) => fromISO(iso).toLocaleDateString("en-GB", options);

export const dayLabel = (iso, today) => {
  if (iso === today) return "Today";
  if (iso === addDays(today, 1)) return "Tomorrow";
  return `On ${format(iso, { weekday: "long", day: "numeric", month: "short" })}`;
};