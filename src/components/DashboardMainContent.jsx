import { useState } from "react";
import DashboardOverview from "./subcomponents/DashboardOverview";
import CalendarView from "./subcomponents/CalendarView";
import ActivityFeed from "./subcomponents/ActivityFeed";
import UpcomingSchedule from "./subcomponents/UpcomingSchedule";

function DashboardMainContent({ today, appointments }) {
  const [selectedDate, setSelectedDate] = useState(today);

  return (
    <div className="dashboardMainComponent">
      <DashboardOverview today={today} />
      <CalendarView
        today={today}
        appointments={appointments}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
      />
      <ActivityFeed />
      <UpcomingSchedule today={today} appointments={appointments} onSelect={setSelectedDate} />
    </div>
  );
}

export default DashboardMainContent;