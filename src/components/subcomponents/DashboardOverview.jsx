import { useState } from "react";
import AnatomySection from "./AnatomySection";
import HealthStatusCard from "./HealthStatusCard";

function DashboardOverview({ today }) {
  const [period, setPeriod] = useState("week");
  const [selected, setSelected] = useState("lungs");

  return (
    <section className="dashboardOverview" id="overview">
      <AnatomySection
        period={period}
        selected={selected}
        onSelect={setSelected}
      />
      <HealthStatusCard
        today={today}
        period={period}
        onPeriodChange={setPeriod}
        selected={selected}
        onSelect={setSelected}
      />
    </section>
  );
}
export default DashboardOverview;
