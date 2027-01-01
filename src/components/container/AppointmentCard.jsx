import { appointmentTypes } from "../../data/appointments";

function AppointmentCard({ appointment, showDoctor, onClick, onCancel }) {
  const type = appointmentTypes[appointment.type];
  const Icon = type.icon;
  const Body = onClick ? "button" : "div";

  return (
    <div className="appointmentCard">
      <Body className="appointmentCard_body" onClick={onClick}>
        <span className="appointmentCard_header">
          <strong>{type.label}</strong>
          <Icon aria-hidden="true" />
        </span>
        <span className="appointment_time">
          {appointment.start} - {appointment.end}
        </span>
        {showDoctor && <span>{appointment.doctor}</span>}
      </Body>
      {onCancel && (
        <button className="cancel_button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </div>
  );
}

export default AppointmentCard;