import React from 'react';

const SortDropdown = ({ currentSort, onSortChange }) => {
  return (
    <select
      value={currentSort}
      onChange={(e) => onSortChange(e.target.value)}
      className="bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="createdAt">Sort by Created Date</option>
      <option value="deadline">Sort by Deadline</option>
      <option value="title">Sort Alphabetically</option>
    </select>
  );
};

export default SortDropdown;
