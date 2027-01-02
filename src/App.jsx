import { useEffect, useState } from "react";
import "./App.css";
import DashboardMainContent from "./components/DashboardMainContent";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import BookingModal from "./components/BookingModal";
import useAppointments from "./hooks/useAppointments";
import { toISO } from "./utils/date";

function App() {
  const [today] = useState(() => toISO(new Date()));
  const { appointments, add, cancel, restore } = useAppointments(today);
  const [selectedDate, setSelectedDate] = useState(today);
  const [bookingDate, setBookingDate] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleBook = (appointment) => {
    add(appointment);
    setSelectedDate(appointment.date);
    setBookingDate(null);
    setToast({ text: "Appointment booked." });
  };

  const handleCancel = (id) => {
    cancel(id);
    setToast({ text: "Appointment cancelled.", undo: () => restore(id) });
  };

  return (
    <div className="app">
      <Header
        onAdd={() =>
          setBookingDate(selectedDate < today ? today : selectedDate)
        }
      />
      <main className="main_layout">
        <SideBar />
        <DashboardMainContent
          today={today}
          appointments={appointments}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onBook={setBookingDate}
          onCancel={handleCancel}
        />
      </main>

      {bookingDate && (
        <BookingModal
          today={today}
          initialDate={bookingDate}
          appointments={appointments}
          onSave={handleBook}
          onClose={() => setBookingDate(null)}
        />
      )}

      <div className="toast_region" role="status">
        {toast && (
          <div className="toast">
            {toast.text}
            {toast.undo && (
              <button
                onClick={() => {
                  toast.undo();
                  setToast(null);
                }}
              >
                Undo
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
