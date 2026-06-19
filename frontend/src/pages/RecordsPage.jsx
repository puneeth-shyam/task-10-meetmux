import React, { useContext, useState } from 'react';
import { RecordContext } from '../context/RecordContext';
import FilterSection from '../components/FilterSection/FilterSection';
import RecordsTable from '../components/RecordsTable/RecordsTable';
import RecordForm from '../components/RecordForm/RecordForm';
import Modal from '../components/Modal/Modal';
import Toast from '../components/Toast/Toast';
import Spinner from '../components/Spinner/Spinner';

const RecordsPage = () => {
  const { records, loading, error, filters, setFilters, pagination, setPagination, addRecord, editRecord, removeRecord } = useContext(RecordContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
  };

  const handleOpenModal = (record = null) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingRecord(null);
    setIsModalOpen(false);
  };

  const handleSubmit = async (formData) => {
    let success = false;
    if (editingRecord) {
      success = await editRecord(editingRecord.id, formData);
      if (success) showToast('Record updated successfully', 'success');
      else showToast('Failed to update record', 'error');
    } else {
      success = await addRecord(formData);
      if (success) showToast('Record added successfully', 'success');
      else showToast('Failed to add record', 'error');
    }
    if (success) handleCloseModal();
  };

  const handleDelete = async (id) => {
    const success = await removeRecord(id);
    if (success) showToast('Record deleted successfully', 'success');
    else showToast('Failed to delete record', 'error');
  };

  return (
    <div className="records-page fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1>Records Management</h1>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>+ Add New Record</button>
      </div>

      <FilterSection filters={filters} setFilters={setFilters} />

      {error && <div className="toast error" style={{position:'static', marginBottom:'1rem'}}><span>{error}</span></div>}
      
      {loading && records.length === 0 ? <Spinner /> : (
        <RecordsTable 
          records={records} 
          loading={loading} 
          pagination={pagination} 
          setPagination={setPagination} 
          onEdit={handleOpenModal} 
          onDelete={handleDelete} 
        />
      )}

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingRecord ? 'Edit Record' : 'Add Record'}>
        <RecordForm initialData={editingRecord} onSubmit={handleSubmit} />
      </Modal>

      {toast.show && <Toast message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, show: false })} />}
    </div>
  );
};

export default RecordsPage;
