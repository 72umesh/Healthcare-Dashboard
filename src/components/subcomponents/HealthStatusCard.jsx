import { useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import StatusCard from "../container/StatusCard";
import healthData from "../../data/statusCardData";
import { addDays } from "../../utils/date";

function HealthStatusCard({ today, period, onPeriodChange, selected, onSelect }) {
  const [showDetails, setShowDetails] = useState(false);
  const current = healthData.find((d) => d.id === selected);

  return (
    <div className="healthStatusCard">
      <select
        className="period_select"
        value={period}
        onChange={(e) => onPeriodChange(e.target.value)}
        aria-label="Health summary period"
      >
        <option value="week">This Week</option>
        <option value="month">This Month</option>
      </select>
      <div className="statusCard_container">
        {healthData
          .filter((d) => d.card)
          .map((data) => (
            <StatusCard
              key={data.id}
              data={data}
              score={data.score[period]}
              checkedOn={addDays(today, -data.checkedDaysAgo)}
              selected={selected === data.id}
              onSelect={() => onSelect(data.id)}
            />
          ))}
      </div>
      <button
        className="details_button"
        aria-expanded={showDetails}
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? "Hide details" : "Details"} <FaArrowRight aria-hidden="true" />
      </button>
      {showDetails && (
        <p className="health_note">
          <strong>{current.title}.</strong> {current.note}
        </p>
      )}
    </div>
  );
}
export default HealthStatusCard;