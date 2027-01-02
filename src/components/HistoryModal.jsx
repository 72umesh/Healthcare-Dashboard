import Modal from "./Modal";
import { appointmentTypes } from "../data/appointments";
import { format } from "../utils/date";

function HistoryModal({ today, appointments, onClose }) {
  const past = appointments
    .filter((a) => a.date < today)
    .sort((a, b) => (b.date + b.start).localeCompare(a.date + a.start));
    
  return (
    <Modal title="Past appointments" onClose={onClose}>
      <ul className="history_list">
        {past.map((a) => (
          <li key={a.id}>
            <strong>{appointmentTypes[a.type].label}</strong>
            <span>
              {format(a.date, {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
              , {a.start} · {a.doctor}
            </span>
          </li>
        ))}
        {!past.length && <li>No past appointments.</li>}
      </ul>
    </Modal>
  );
}
export default HistoryModal;
