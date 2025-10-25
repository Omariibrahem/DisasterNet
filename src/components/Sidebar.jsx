import React from "react";
import "./Sidebar.css";
import FilterControls from "./FilterControls"; // 1. Import it

// 2. Add new props
function Sidebar({ disasters, onAlertClick, currentFilter, onFilterChange }) {
  return (
    <aside className="sidebar">
      {/* 3. Add the new component here */}
      <FilterControls
        currentFilter={currentFilter}
        onFilterChange={onFilterChange}
      />

      <h2>Active Alerts ({disasters.length})</h2>
      <ul>
        {disasters.map((disaster) => (
          <li
            key={disaster.id}
            className="alert-item"
            onClick={() => onAlertClick(disaster)}
          >
            <h3>{disaster.title}</h3>
            <p>{disaster.description}</p>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
