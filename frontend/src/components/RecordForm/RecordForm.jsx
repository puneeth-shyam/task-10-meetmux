import React, { useState, useEffect } from 'react';

const RecordForm = ({ initialData, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    status: 'Active',
    category_id: '1',
    description: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        status: initialData.status || 'Active',
        category_id: initialData.category_id || '1',
        description: initialData.description || ''
      });
    }
  }, [initialData]);

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.status) newErrors.status = 'Status is required';
    if (!formData.category_id) newErrors.category_id = 'Category is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Name</label>
        <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} />
        {errors.name && <small style={{color: 'var(--danger)'}}>{errors.name}</small>}
      </div>
      <div className="form-group">
        <label>Status</label>
        <select name="status" className="form-control" value={formData.status} onChange={handleChange}>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
        </select>
        {errors.status && <small style={{color: 'var(--danger)'}}>{errors.status}</small>}
      </div>
      <div className="form-group">
        <label>Category</label>
        <select name="category_id" className="form-control" value={formData.category_id} onChange={handleChange}>
          <option value="1">Technology</option>
          <option value="2">Finance</option>
          <option value="3">Healthcare</option>
          <option value="4">Education</option>
          <option value="5">Marketing</option>
        </select>
        {errors.category_id && <small style={{color: 'var(--danger)'}}>{errors.category_id}</small>}
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea name="description" className="form-control" rows="3" value={formData.description} onChange={handleChange}></textarea>
      </div>
      <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
        {initialData ? 'Update Record' : 'Add Record'}
      </button>
    </form>
  );
};

export default RecordForm;
