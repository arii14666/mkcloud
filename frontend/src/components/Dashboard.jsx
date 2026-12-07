
import DashboardCard from "../components/DashboardCard";
import ServerTable from "../components/ServerTable";

function Dashboard() {
  return (
    <div>
      <h2 className="mb-4">
        Dashboard
      </h2>

      <div className="row">
        <DashboardCard
          title="Total Server"
          value="12"
          color="primary"
        />

        <DashboardCard
          title="Running"
          value="8"
          color="success"
        />

        <DashboardCard
          title="Stopped"
          value="3"
          color="danger"
        />

        <DashboardCard
          title="Maintenance"
          value="1"
          color="warning"
        />
      </div>

      <ServerTable />
    </div>
  );
}

export default Dashboard;
