import { useEffect, useState } from "react";
import "./App.css";
import DashboardMainContent from "./components/DashboardMainContent";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import BookingModal from "./components/BookingModal";
import HistoryModal from "./components/HistoryModal";
import useAppointments from "./hooks/useAppointments";
import { toISO } from "./utils/date";

function App() {
  const [today] = useState(() => toISO(new Date()));
  const { appointments, add, cancel, restore } = useAppointments(today);
  const [selectedDate, setSelectedDate] = useState(today);
  const [bookingDate, setBookingDate] = useState(null);
  const [toast, setToast] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [activeLink, setActiveLink] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const goTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const openDate = (date) => {
    setSelectedDate(date);
    goTo("calendar");
  };

  const handleNav = (link) => {
    setMenuOpen(false);
    if (link.action === "history") return setShowHistory(true);
    if (!link.target) return setToast({ text: `${link.title} is not part of this demo.` });
    setActiveLink(link.title);
    goTo(link.target);
  };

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
        today={today}
        appointments={appointments}
        onSelectDate={openDate}
        onAdd={() => setBookingDate(selectedDate < today ? today : selectedDate)}
        onMenu={() => setMenuOpen((open) => !open)}
      />
      <main className="main_layout">
        <SideBar open={menuOpen} active={activeLink} onNavigate={handleNav} />
        {menuOpen && <div className="backdrop" onClick={() => setMenuOpen(false)} />}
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

      {showHistory && (
        <HistoryModal
          today={today}
          appointments={appointments}
          onClose={() => setShowHistory(false)}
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