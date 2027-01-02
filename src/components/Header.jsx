import { useState } from "react";
import { HiMenu } from "react-icons/hi";
import { appointmentTypes } from "../data/appointments";
import { addDays, dayLabel } from "../utils/date";

function Header({ today, appointments, onSelectDate, onAdd, onMenu }) {
  const [query, setQuery] = useState("");
  const [showNotes, setShowNotes] = useState(false);
  const [read, setRead] = useState([]);

  const term = query.trim().toLowerCase();
  const results = term
    ? appointments
        .filter((a) =>
          `${appointmentTypes[a.type].label} ${a.doctor}`
            .toLowerCase()
            .includes(term),
        )
        .filter((a) => a.date >= today)
        .slice(0, 6)
    : [];

  const reminders = appointments.filter(
    (a) => a.date >= today && a.date <= addDays(today, 1),
  );
  const unread = reminders.filter((a) => !read.includes(a.id)).length;

  const choose = (date) => {
    setQuery("");
    setShowNotes(false);
    onSelectDate(date);
  };

  const closeOnBlur = (close) => (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) close();
  };

  const item = (a) => (
    <li key={a.id}>
      <button onClick={() => choose(a.date)}>
        <strong>{appointmentTypes[a.type].label}</strong>
        <span>
          {dayLabel(a.date, today).replace(/^On /, "")}, {a.start} · {a.doctor}
        </span>
      </button>
    </li>
  );

  return (
    <header className="header">
      <div className="header_container">
        <button className="menu_button" onClick={onMenu} aria-label="Open menu">
          <HiMenu />
        </button>
        <div className="title">
          <span>Health</span>care.
        </div>

        <div className="searchbar_container flex-center">
          <div className="searchbar" onBlur={closeOnBlur(() => setQuery(""))}>
            <span className="searchbar_icon" aria-hidden="true">
              🔍
            </span>
            <input
              type="search"
              className="searchbar_input"
              placeholder="Search appointments or doctors"
              aria-label="Search appointments or doctors"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setQuery("");
                if (e.key === "Enter" && results[0]) choose(results[0].date);
              }}
            />
            {term && (
              <ul className="dropdown">
                {results.length ? (
                  results.map(item)
                ) : (
                  <li className="empty">No upcoming matches</li>
                )}
              </ul>
            )}
          </div>

          <div
            className="notifications"
            onBlur={closeOnBlur(() => setShowNotes(false))}
          >
            <button
              className="notification_icon"
              aria-label={`Notifications, ${unread} unread`}
              aria-expanded={showNotes}
              onClick={(e) => {
                e.currentTarget.focus();
                if (showNotes) setRead(reminders.map((a) => a.id));
                setShowNotes(!showNotes);
              }}
            >
              🔔{unread > 0 && <span className="badge">{unread}</span>}
            </button>
            {showNotes && (
              <ul className="dropdown dropdown_right">
                <li className="empty">Today and tomorrow</li>
                {reminders.length ? (
                  reminders.map(item)
                ) : (
                  <li className="empty">Nothing due</li>
                )}
              </ul>
            )}
          </div>
        </div>

        <div className="user_profile">
          <div className="user_profile_picture flex-center">👦🏻</div>
          <button
            className="user_profile_add flex-center"
            onClick={onAdd}
            aria-label="Book appointment"
          >
            +
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
