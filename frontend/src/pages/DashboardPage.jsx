import React, { useContext } from 'react';
import AnalyticsCards from '../components/AnalyticsCards/AnalyticsCards';
import Charts from '../components/Charts/Charts';
import Spinner from '../components/Spinner/Spinner';
import { RecordContext } from '../context/RecordContext';

const DashboardPage = () => {
  const { loading, error } = useContext(RecordContext);

  return (
    <div className="dashboard-page fade-in">
      <h1 className="mb-4">Dashboard Analytics</h1>
      {error && <div className="toast error"><span>{error}</span></div>}
      {loading ? <Spinner /> : (
        <>
          <AnalyticsCards />
          <Charts />
        </>
      )}
    </div>
  );
};

export default DashboardPage;
