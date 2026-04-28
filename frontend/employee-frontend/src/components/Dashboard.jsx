import React, { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

function Dashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    axios.get("/employees/stats")
      .then(response => setStats(response.data))
      .catch(error => console.error(error));
  }, []);

  const data = {
    labels: ["Total Employees", "Unique Emails"],
    datasets: [{
      label: "Employee Stats",
      data: [stats.totalEmployees, stats.uniqueEmails],
      backgroundColor: ["#36A2EB", "#FF6384"]
    }]
  };

  return (
    <div className="container mt-5">
      <h2>Dashboard</h2>
      <Bar data={data} />
    </div>
  );
}

export default Dashboard;
