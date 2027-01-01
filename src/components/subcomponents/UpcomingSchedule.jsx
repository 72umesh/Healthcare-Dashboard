import { useState } from "react";
import AppointmentCard from "../container/AppointmentCard";
import { dayLabel } from "../../utils/date";

function UpcomingSchedule({ today, appointments, onSelect }) {
  const [showAll, setShowAll] = useState(false);
  const upcoming = appointments.filter((a) => a.date > today);
  const visible = showAll ? upcoming : upcoming.slice(0, 4);
  const dates = [...new Set(visible.map((a) => a.date))];

  return (
    <section className="upcomingSchedule" id="schedule">
      <div className="upcoming_header">
        <h3>The Upcoming Schedule</h3>
        {upcoming.length > 4 && (
          <button onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show less" : `Show all (${upcoming.length})`}
          </button>
        )}
      </div>

      {!upcoming.length && <p className="day_title">Nothing scheduled yet.</p>}
      {dates.map((date) => (
        <div key={date}>
          <p className="day_title">{dayLabel(date, today)}</p>
          <div className="eachDay_container">
            {visible
              .filter((a) => a.date === date)
              .map((a) => (
                <AppointmentCard key={a.id} appointment={a} onClick={() => onSelect(a.date)} />
              ))}
          </div>
        </div>
      ))}
    </section>
  );
}
export default UpcomingSchedule;