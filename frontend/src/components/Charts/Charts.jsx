import React, { useContext } from 'react';
import { RecordContext } from '../../context/RecordContext';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Doughnut, Bar } from 'react-chartjs-2';
import './Charts.css';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Charts = () => {
  const { analytics } = useContext(RecordContext);

  if (!analytics) return null;

  const getColors = (count) => {
    const colors = [
      '#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6'
    ];
    return colors.slice(0, count);
  };

  const categoryData = {
    labels: analytics.categoryDistribution.map(item => item.category || 'Unknown'),
    datasets: [{
      data: analytics.categoryDistribution.map(item => item.count),
      backgroundColor: getColors(analytics.categoryDistribution.length),
      borderWidth: 0,
    }]
  };

  const statusData = {
    labels: analytics.statusDistribution.map(item => item.status),
    datasets: [{
      data: analytics.statusDistribution.map(item => item.count),
      backgroundColor: ['#10B981', '#F59E0B', '#EF4444'],
      borderWidth: 0,
    }]
  };

  const trendData = {
    labels: analytics.monthlyTrend.map(item => item.month),
    datasets: [{
      label: 'New Records',
      data: analytics.monthlyTrend.map(item => item.count),
      backgroundColor: '#4F46E5',
      borderRadius: 4,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#f8fafc' } }
    }
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
    },
    plugins: { legend: { display: false } }
  };

  return (
    <div className="charts-grid">
      <div className="card chart-container">
        <h3>Category Distribution</h3>
        <div style={{ height: '250px' }}>
          <Pie data={categoryData} options={chartOptions} />
        </div>
      </div>
      <div className="card chart-container">
        <h3>Status Distribution</h3>
        <div style={{ height: '250px' }}>
          <Doughnut data={statusData} options={chartOptions} />
        </div>
      </div>
      <div className="card chart-container" style={{ gridColumn: '1 / -1' }}>
        <h3>Monthly Trend</h3>
        <div style={{ height: '300px' }}>
          <Bar data={trendData} options={barOptions} />
        </div>
      </div>
    </div>
  );
};

export default Charts;
