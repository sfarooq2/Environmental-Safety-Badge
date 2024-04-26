import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';

const ChartComponent = () => {
  const [chartData, setChartData] = useState({
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'Example Dataset',
        data: [65, 59, 80, 81, 56, 55, 40],
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
      },
    ],
  });

  // Function to update chart data
  const updateChartData = () => {
    // Generate new data (for demonstration, you can replace this with your own logic)
    const newData = chartData.datasets[0].data.map(() => Math.floor(Math.random() * 100));
    
    // Update the state with the new data
    setChartData({
      ...chartData,
      datasets: [{ ...chartData.datasets[0], data: newData }],
    });
  };

  return (
    <div>
      <h2>Line Chart Example</h2>
      <button onClick={updateChartData}>Update Chart</button>
      <Line data={chartData} />
    </div>
  );
};

export default ChartComponent;
