import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const token = localStorage.getItem("token");

    const res = await axios.get("http://localhost:5000/api/tasks", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === "Pending").length;
  const progress = tasks.filter((t) => t.status === "In Progress").length;
  const completed = tasks.filter((t) => t.status === "Completed").length;

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <p>Overview of employee tasks and work progress.</p>

      <div className="stats">
        <div className="stat-card">
          <h2>{total}</h2>
          <p>Total Tasks</p>
        </div>
        <div className="stat-card">
          <h2>{pending}</h2>
          <p>Pending</p>
        </div>
        <div className="stat-card">
          <h2>{progress}</h2>
          <p>In Progress</p>
        </div>
        <div className="stat-card">
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;