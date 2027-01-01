import { useState } from "react";
import "./App.css";
import DashboardMainContent from "./components/DashboardMainContent";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import { sampleAppointments } from "./data/appointments";
import { toISO } from "./utils/date";

function App() {
  const [today] = useState(() => toISO(new Date()));
  const [appointments] = useState(() => sampleAppointments(today));

  return (
    <div className="app">
      <Header />
      <main className="main_layout">
        <SideBar />
        <DashboardMainContent today={today} appointments={appointments} />
      </main>
    </div>
  );
}

export default App;