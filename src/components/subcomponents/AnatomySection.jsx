import images from "../../data/images";
import healthData, { statusFor } from "../../data/statusCardData";

const pinned = { heart: "❤️ Healthy Heart", bone: "🦵 Healthy Leg" };

function AnatomySection({ period, selected, onSelect }) {
  return (
    <div className="anatomySection">
      <h1>Dashboard</h1>
      <div className="human_body">
        <div className="human_figure">
          <img src={images.humanAnatomy} alt="Human anatomy" />
          {healthData.map((part) => {
            const status = statusFor(part.score[period]);
            const active = selected === part.id;
            const healthy = status.label === "Good";
            const text =
              pinned[part.id] && healthy
                ? pinned[part.id]
                : `${part.id === "bone" ? "🦵 Leg" : part.title}: ${status.label}`;
            return (
              <button
                key={part.id}
                className={`hotspot hotspot_${part.id}${active ? " selected" : ""}`}
                style={{
                  left: `${part.x}%`,
                  top: `${part.y}%`,
                  "--dot": status.color,
                }}
                aria-label={`${part.title}: ${status.label}`}
                aria-pressed={active}
                onClick={() => onSelect(part.id)}
              >
                {(active || pinned[part.id]) && (
                  <span className="hotspot_label">{text}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
export default AnatomySection;
