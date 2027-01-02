import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import AppointmentCard from "../container/AppointmentCard";
import { addDays, format, startOfWeek } from "../../utils/date";

function CalendarView({ today, appointments, selectedDate, onSelectDate, onBook, onCancel }) {
  const monday = startOfWeek(selectedDate);
  const week = Array.from({ length: 7 }, (_, i) => addDays(monday, i));
  const onDate = (date) => appointments.filter((a) => a.date === date);
  const selected = onDate(selectedDate);

  return (
    <section className="calendarView" id="calendar">
      <div className="calendar_header">
        <h3>{format(selectedDate, { month: "long", year: "numeric" })}</h3>
        <div className="arrow_container">
          {selectedDate !== today && (
            <button className="today_button" onClick={() => onSelectDate(today)}>Today</button>
          )}
          <button onClick={() => onSelectDate(addDays(selectedDate, -7))} aria-label="Previous week">
            <FaArrowLeft />
          </button>
          <button onClick={() => onSelectDate(addDays(selectedDate, 7))} aria-label="Next week">
            <FaArrowRight />
          </button>
        </div>
      </div>

      <div className="calendar_grid">
        {week.map((date) => {
          const items = onDate(date);
          return (
            <button
              key={date}
              className={`day_column${date === selectedDate ? " selected" : ""}${date === today ? " today" : ""}`}
              aria-pressed={date === selectedDate}
              aria-label={`${format(date, { weekday: "long", day: "numeric", month: "long" })}, ${items.length} appointments`}
              onClick={() => onSelectDate(date)}
            >
              <span>{format(date, { weekday: "short" })}</span>
              <strong>{format(date, { day: "numeric" })}</strong>
              {[0, 1, 2].map((i) => (
                <span key={i} className="slot">
                  {i === 2 && items.length > 3 ? `+${items.length - 2}` : items[i]?.start ?? "--"}
                </span>
              ))}
            </button>
          );
        })}
      </div>

      <div className="calendar_appointment">
        {selected.map((a) => (
          <AppointmentCard
            key={a.id}
            appointment={a}
            showDoctor
            onCancel={a.date >= today ? () => onCancel(a.id) : undefined}
          />
        ))}
        {!selected.length && (
          <div className="empty_day">
            No appointments on {format(selectedDate, { day: "numeric", month: "short" })}.
            {selectedDate >= today && (
              <button className="primary_button" onClick={() => onBook(selectedDate)}>Book one</button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
export default CalendarView;