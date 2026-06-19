import React, { useContext } from 'react';
import { RecordContext } from '../../context/RecordContext';
import './AnalyticsCards.css';

const AnalyticsCards = () => {
  const { analytics } = useContext(RecordContext);

  if (!analytics) return null;

  const cards = [
    { title: 'Total Records', count: analytics.totalRecords, icon: '📊', colorClass: 'icon-blue' },
    { title: 'Active Records', count: analytics.activeRecords, icon: '⚡', colorClass: 'icon-green' },
    { title: 'Completed Records', count: analytics.completedRecords, icon: '✅', colorClass: 'icon-yellow' },
    { title: 'Pending Records', count: analytics.pendingRecords, icon: '⏳', colorClass: 'icon-red' },
  ];

  return (
    <div className="analytics-cards">
      {cards.map((card, index) => (
        <div key={index} className="card glass">
          <div className={`card-icon ${card.colorClass}`}>{card.icon}</div>
          <div className="card-info">
            <h3>{card.title}</h3>
            <p>{card.count}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AnalyticsCards;
