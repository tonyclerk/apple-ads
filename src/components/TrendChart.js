import React from 'react';
import { useSelector } from 'react-redux';
import { Line } from 'react-chartjs-2';
import { FaPlus, FaChartBar, FaExpand, FaChartPie } from "react-icons/fa";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function TrendChart() {
  const { spend, dates } = useSelector((state) => state.dashboard.data);

  const data = {
    labels: dates,
    datasets: [
      {
        label: "Spend",
        data: spend,
        borderColor: "#FF8800",
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        fill: true,
      },
    ],
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-4 w-full max-w-5xl mx-auto">
      {/* Header with icons */}
      <div className="flex justify-between items-center mb-4">
        {/* Left icon */}
        <FaPlus className="text-gray-600 text-xl cursor-pointer hover:text-gray-800" />

        {/* Right icons */}
        <div className="flex space-x-4">
          <FaChartBar className="text-gray-600 text-xl cursor-pointer hover:text-gray-800" />
          <FaExpand className="text-gray-600 text-xl cursor-pointer hover:text-gray-800" />
          <FaChartPie className="text-gray-600 text-xl cursor-pointer hover:text-gray-800" />
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <Line data={data} />
      </div>
    </div>
  );
}

export default TrendChart;
