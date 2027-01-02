import activityData, { activitySeries } from "../../data/activityFeedData";
import { addDays, startOfWeek } from "../../utils/date";

function ActivityFeed({ today, selectedDate, appointments, onSelectDate }) {
  const monday = startOfWeek(selectedDate);
  const sunday = addDays(monday, 6);
  const count = appointments.filter(
    (a) => a.date >= monday && a.date <= sunday,
  ).length;

  return (
    <section className="activityFeed" id="activity">
      <div className="activityFeed_header">
        <h4>Activity</h4>
        <p>
          {count} appointment{count === 1 ? "" : "s"}{" "}
          {monday === startOfWeek(today) ? "this week" : "that week"}
        </p>
      </div>

      <div className="activityFeed_bars">
        {activityData.map((data, index) => {
          const date = addDays(monday, index);
          const summary = data.bars.map((v, i) => `${activitySeries[i]} ${v}%`);
          return (
            <button
              key={data.day}
              className={`activity_day${date === selectedDate ? " selected" : ""}`}
              aria-label={`${data.day}: ${summary.join(", ")}`}
              onClick={() => onSelectDate(date)}
            >
              <span className="bars">
                {data.bars.map((height, i) => (
                  <span
                    key={i}
                    className={`bar series_${i}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </span>
              <span className="day-label">{data.day}</span>
              <span className="tooltip" aria-hidden="true">
                {summary.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
            </button>
          );
        })}
      </div>

      <ul className="legend">
        {activitySeries.map((name, i) => (
          <li key={name}>
            <span className={`series_${i}`} />
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
export default ActivityFeed;
