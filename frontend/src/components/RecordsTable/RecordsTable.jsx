import React from 'react';
import './RecordsTable.css';

const RecordsTable = ({ records, loading, pagination, setPagination, onEdit, onDelete }) => {
  if (loading) return null;

  if (records.length === 0) {
    return (
      <div className="empty-state glass">
        <h3>No records found</h3>
        <p>Try adjusting your search or filters.</p>
      </div>
    );
  }

  const handlePrev = () => {
    if (pagination.page > 1) {
      setPagination({ ...pagination, page: pagination.page - 1 });
    }
  };

  const handleNext = () => {
    if (pagination.page < pagination.totalPages) {
      setPagination({ ...pagination, page: pagination.page + 1 });
    }
  };

  return (
    <div className="table-responsive glass">
      <table className="records-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Category</th>
            <th>Description</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map(record => (
            <tr key={record.id}>
              <td>{record.id}</td>
              <td>{record.name}</td>
              <td>
                <span className={`status-badge ${record.status}`}>{record.status}</span>
              </td>
              <td>{record.category_name}</td>
              <td>{record.description?.substring(0, 30)}{record.description?.length > 30 ? '...' : ''}</td>
              <td>{new Date(record.created_at).toLocaleDateString()}</td>
              <td>
                <div className="action-buttons">
                  <button className="btn btn-secondary" onClick={() => onEdit(record)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => {
                    if (window.confirm('Are you sure you want to delete this record?')) {
                      onDelete(record.id);
                    }
                  }}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        <span>Showing page {pagination.page} of {pagination.totalPages} ({pagination.total} records)</span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-secondary" disabled={pagination.page === 1} onClick={handlePrev}>Previous</button>
          <button className="btn btn-secondary" disabled={pagination.page === pagination.totalPages} onClick={handleNext}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default RecordsTable;
