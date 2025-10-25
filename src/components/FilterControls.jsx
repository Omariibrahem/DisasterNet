import React from "react";
import "./FilterControls.css"; // We'll create this next

// We pass in the current filter and the function to change it
function FilterControls({ currentFilter, onFilterChange }) {
  const filters = [
    { key: "all", label: "All" },
    { key: "fire", label: " Fires" },
    { key: "flood", label: " Floods" },
    { key: "earthquake", label: " Earthquakes" },
  ];

  return (
    <div className="filter-controls">
      {filters.map((filter) => (
        <button
          key={filter.key}
          // Add the 'active' class if this is the current filter
          className={`filter-button ${
            currentFilter === filter.key ? "active" : ""
          }`}
          onClick={() => onFilterChange(filter.key)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

export default FilterControls;
