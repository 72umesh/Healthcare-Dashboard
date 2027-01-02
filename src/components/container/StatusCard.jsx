import { statusFor } from "../../data/statusCardData";
import { format } from "../../utils/date";

function StatusCard({ data, score, checkedOn, selected, onSelect }) {
  const Icon = data.icon;
  const status = statusFor(score);

  return (
    <button
      className={`statusCard${selected ? " selected" : ""}`}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="statusCard_header">
        <Icon className="statusCard_Icon" aria-hidden="true" />
        <strong>{data.title}</strong>
      </span>
      <span className="date">
        Checked {format(checkedOn, { day: "numeric", month: "short" })}
      </span>
      <span className="statusbar_container">
        <span className="status_bar" style={{ width: `${score}%`, backgroundColor: status.color }} />
      </span>
      <span className="status_text">
        <span>{status.label}</span>
        <span>{score}%</span>
      </span>
    </button>
  );
}
export default StatusCard;