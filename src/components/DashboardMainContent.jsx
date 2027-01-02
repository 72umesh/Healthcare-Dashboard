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
      <div className="dashboard_column">
        <DashboardOverview today={today} />
        <ActivityFeed
          today={today}
          selectedDate={selectedDate}
          appointments={appointments}
          onSelectDate={onSelectDate}
        />
      </div>
      <div className="dashboard_column">
        <CalendarView
          today={today}
          appointments={appointments}
          selectedDate={selectedDate}
          onSelectDate={onSelectDate}
          onBook={onBook}
          onCancel={onCancel}
        />
        <UpcomingSchedule
          today={today}
          appointments={appointments}
          onSelect={onSelectDate}
        />
      </div>
    </div>
  );
}

export default DashboardMainContent;