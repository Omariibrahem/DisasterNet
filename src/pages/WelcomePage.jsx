import React from "react";
import { Link } from "react-router-dom"; // Import Link
import "./WelcomePage.css"; // We will create this

function WelcomePage() {
  return (
    <div className="welcome-container">
      <div className="welcome-box">
        <h1>Welcome to DisasterNet AI</h1>
        <p>An AI-Powered Disaster Response Platform.</p>
        <Link to="/dashboard" className="welcome-button">
          Go to Live Map
        </Link>
      </div>
    </div>
  );
}

export default WelcomePage;
