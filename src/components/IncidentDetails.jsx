import React from "react";
import "./IncidentDetails.css"; // We'll create this next

function IncidentDetails({ incident, onBack }) {
  // Helper to get the right icon class for the title
  const getIconForType = (type) => {
    if (type === "fire") return "🔥";
    if (type === "flood") return "💧";
    if (type === "earthquake") return "🌍";
    return "🚨";
  };

  return (
    <aside className="incident-details">
      <button className="back-button" onClick={onBack}>
        &larr; Back to All Alerts
      </button>

      <div className="incident-header">
        <span className="incident-icon">{getIconForType(incident.type)}</span>
        <h2>{incident.title}</h2>
      </div>
      <p className="incident-description">{incident.description}</p>

      {/* This is the placeholder for your team's data */}
      <div className="placeholder-module">
        <h3>Security Risk Analysis</h3>
        <p>
          Risk Level: <strong>High</strong> (Simulated Data)
        </p>
        <ul>
          <li>Risk of structural collapse.</li>
          <li>Potential for aftershocks.</li>
          <li>Compromised utility lines.</li>
        </ul>
      </div>

      {/* This is the second placeholder */}
      <div className="placeholder-module">
        <h3>48-Hour Forecast</h3>
        <p>
          Analysis for this incident will appear here once the AI model is
          connected.
        </p>
        <div className="loading-bar">Connecting to ModelArts...</div>
      </div>
    </aside>
  );
}

export default IncidentDetails;
