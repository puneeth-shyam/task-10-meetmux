import React from 'react';
import './SearchBar.css';

const SearchBar = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        name="search"
        placeholder="Search by Name..."
        className="form-control"
        value={filters.search}
        onChange={handleChange}
      />
      <input
        type="number"
        name="searchId"
        placeholder="Search by ID..."
        className="form-control"
        value={filters.searchId}
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchBar;
