import React from 'react';
import SearchBar from '../SearchBar/SearchBar';
import './FilterSection.css';

const FilterSection = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="filter-section">
      <SearchBar filters={filters} setFilters={setFilters} />
      <div className="filters-wrapper">
        <select name="status" className="form-control" value={filters.status} onChange={handleChange}>
          <option value="">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
        </select>
        <select name="category" className="form-control" value={filters.category} onChange={handleChange}>
          <option value="">All Categories</option>
          <option value="1">Technology</option>
          <option value="2">Finance</option>
          <option value="3">Healthcare</option>
          <option value="4">Education</option>
          <option value="5">Marketing</option>
        </select>
      </div>
    </div>
  );
};

export default FilterSection;
