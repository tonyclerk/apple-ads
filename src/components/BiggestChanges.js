import React from 'react';
import { useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import Taskbar from './Taskbar';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function BiggestChanges({ data }) {
  // Example data: profits positive, losses negative
  const labels = data.map(item => item.label); // ["Product A", "Product B", ...]
  const values = data.map(item => item.value); // positive = profit, negative = loss
   const [activeTab, setActiveTab] = useState('Campaigns');
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Profit/Loss',
        data: values,
        backgroundColor: values.map(v => (v >= 0 ? '#3b82f6' : '#ef4444')), // Blue for profit, red for loss
      },
    ],
  };

  const options = {
    indexAxis: 'y', // horizontal bars
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.raw >= 0 ? '+' : ''}${context.raw}`,
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        min: Math.min(...values) * 1.2, // ensures space for negative values
        max: Math.max(...values) * 1.2, 
        ticks: {
          callback: (value) => `${value}`, 
        },
        grid: {
          drawTicks: false,
        },
      },
      y: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-4 w-full max-w-5xl mx-auto">
      <Taskbar activeTab={activeTab} onTabClick={setActiveTab} />

      {/* Content area */}
      <div className="mt-4">
        {activeTab === 'Campaigns' && <p>Campaigns content</p>}
        {activeTab === 'Ad Groups' && <p>Ad Groups content</p>}
        {activeTab === 'Keywords' && <p>Keywords content</p>}
        {activeTab === 'Ads' && <p>Ads content</p>}
      </div>
      <h2 className="text-2xl font-bold mb-4 text-center">Biggest Changes</h2>
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default BiggestChanges;