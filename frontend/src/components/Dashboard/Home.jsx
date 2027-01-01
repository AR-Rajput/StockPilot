import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import "./Home.css";

export default function Home() {
  return (
    <div className="dashboard-app">
      <TopBar />
      <Dashboard />
    </div>
  );
}
