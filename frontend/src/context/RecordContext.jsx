import React, { createContext, useState, useEffect } from 'react';
import * as apiService from '../services/api';

export const RecordContext = createContext();

export const RecordProvider = ({ children }) => {
  const [records, setRecords] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [pagination, setPagination] = useState({
    page: 1, limit: 10, total: 0, totalPages: 0
  });
  
  const [filters, setFilters] = useState({
    search: '', searchId: '', status: '', category: ''
  });

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const data = await apiService.getRecords({ ...filters, page: pagination.page, limit: pagination.limit });
      setRecords(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const data = await apiService.getAnalytics();
      setAnalytics(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addRecord = async (record) => {
    try {
      await apiService.createRecord(record);
      fetchRecords();
      fetchAnalytics();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const editRecord = async (id, record) => {
    try {
      await apiService.updateRecord(id, record);
      fetchRecords();
      fetchAnalytics();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const removeRecord = async (id) => {
    try {
      await apiService.deleteRecord(id);
      fetchRecords();
      fetchAnalytics();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [filters, pagination.page, pagination.limit]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return (
    <RecordContext.Provider value={{
      records,
      analytics,
      loading,
      error,
      filters,
      setFilters,
      pagination,
      setPagination,
      fetchRecords,
      fetchAnalytics,
      addRecord,
      editRecord,
      removeRecord
    }}>
      {children}
    </RecordContext.Provider>
  );
};
