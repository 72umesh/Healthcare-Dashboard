import { useEffect, useMemo, useState } from "react";
import { sampleAppointments } from "../data/appointments";

const KEY = "healthcare-dashboard:v1";

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return { added: saved?.added ?? [], cancelled: saved?.cancelled ?? [] };
  } catch {
    return { added: [], cancelled: [] };
  }
};

export default function useAppointments(today) {
  const [changes, setChanges] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(changes));
    } catch {
      // storage unavailable: the app still works for this visit
    }
  }, [changes]);

  const appointments = useMemo(
    () =>
      [...sampleAppointments(today), ...changes.added]
        .filter((a) => !changes.cancelled.includes(a.id))
        .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start)),
    [today, changes],
  );

  const add = (appointment) =>
    setChanges((c) => ({
      ...c,
      added: [...c.added, { ...appointment, id: `user-${Date.now()}` }],
    }));

  const cancel = (id) =>
    setChanges((c) => ({ ...c, cancelled: [...c.cancelled, id] }));

  const restore = (id) =>
    setChanges((c) => ({
      ...c,
      cancelled: c.cancelled.filter((x) => x !== id),
    }));

  return { appointments, add, cancel, restore };
}
