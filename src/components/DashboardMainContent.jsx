import DashboardOverview from "./subcomponents/DashboardOverview";
import CalendarView from "./subcomponents/CalendarView";
import ActivityFeed from "./subcomponents/ActivityFeed";
import UpcomingSchedule from "./subcomponents/UpcomingSchedule";

function DashboardMainContent({
  today,
  appointments,
  selectedDate,
  onSelectDate,
  onBook,
  onCancel,
}) {
  return (
    <div className="dashboardMainComponent">
      <DashboardOverview today={today} />
      <CalendarView
        today={today}
        appointments={appointments}
        selectedDate={selectedDate}
        onSelectDate={onSelectDate}
        onBook={onBook}
        onCancel={onCancel}
      />
      <ActivityFeed
        today={today}
        selectedDate={selectedDate}
        appointments={appointments}
        onSelectDate={onSelectDate}
      />
      <UpcomingSchedule
        today={today}
        appointments={appointments}
        onSelect={onSelectDate}
      />
    </div>
  );
}

export default DashboardMainContent;
