import React from "react";
import "./ModeToggle.css";

// 1. Changed prop name to be more descriptive
function ModeToggle({ isAutoZoomEnabled, onToggle }) {
  return (
    <div className="mode-toggle-container">
      <label className="mode-toggle-switch">
        <input
          type="checkbox"
          // 2. Use the new prop
          checked={isAutoZoomEnabled}
          onChange={onToggle}
        />
        <span className="slider"></span>
      </label>
      <span className="toggle-label">
        {/* 3. Change labels to match the behavior */}
        {isAutoZoomEnabled ? "Interactive" : "Monitor Mode"}
      </span>
    </div>
  );
}

export default ModeToggle;
