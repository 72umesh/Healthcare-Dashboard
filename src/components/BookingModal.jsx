import { useState } from "react";
import Modal from "./Modal";
import { appointmentTypes } from "../data/appointments";

function BookingModal({ today, initialDate, appointments, onSave, onClose }) {
  const [form, setForm] = useState({
    type: "dentist",
    date: initialDate,
    start: "10:00",
    end: "10:30",
  });
  const [error, setError] = useState("");

  const update = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setError("");
  };

  const submit = (e) => {
    e.preventDefault();
    if (form.end <= form.start)
      return setError("End time must be after start time.");
    const clash = appointments.find(
      (a) => a.date === form.date && form.start < a.end && form.end > a.start,
    );
    if (clash) {
      return setError(
        `Overlaps with ${appointmentTypes[clash.type].label} (${clash.start} - ${clash.end}).`,
      );
    }
    onSave({ ...form, doctor: appointmentTypes[form.type].doctor });
  };

  return (
    <Modal title="Book appointment" onClose={onClose}>
      <form className="booking_form" onSubmit={submit}>
        <label>
          Speciality
          <select value={form.type} onChange={update("type")}>
            {Object.entries(appointmentTypes).map(([key, t]) => (
              <option key={key} value={key}>
                {t.label} · {t.doctor}
              </option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input
            type="date"
            required
            min={today}
            value={form.date}
            onChange={update("date")}
          />
        </label>
        <div className="form_row">
          <label>
            From
            <input
              type="time"
              required
              value={form.start}
              onChange={update("start")}
            />
          </label>
          <label>
            To
            <input
              type="time"
              required
              value={form.end}
              onChange={update("end")}
            />
          </label>
        </div>
        {error && (
          <p className="form_error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="primary_button">
          Book
        </button>
      </form>
    </Modal>
  );
}
export default BookingModal;
