import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./DashboardPage.css";
import L from "leaflet";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import MapController from "../components/MapController";
import IncidentDetails from "../components/IncidentDetails";
import ModeToggle from "../components/ModeToggle";

// --- Icon Fix (no change) ---
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import iconRetina from "leaflet/dist/images/marker-icon-2x.png";
L.Icon.Default.mergeOptions({
  iconUrl: icon,
  iconRetinaUrl: iconRetina,
  shadowUrl: iconShadow,
});
// --- End Icon Fix ---

// --- Local Icons (no change) ---
import fireIconUrl from "../icons/fire.png";
import floodIconUrl from "../icons/flood.png";
import earthquakeIconUrl from "../icons/earthquake.jpeg";
// --- End Local Icons ---

// Data (no change)
const initialDisasters = [
  {
    id: 1,
    type: "fire",
    title: "Wildfire Reported",
    description: "Smoke seen near Ain Drahem.",
    position: [36.77, 8.68],
  },
  {
    id: 2,
    type: "flood",
    title: "Flood Warning",
    description: "Nile river overflow in Cairo.",
    position: [30.04, 31.23],
  },
  {
    id: 3,
    type: "earthquake",
    title: "Earthquake Alert",
    description: "Minor tremor felt in Al Hoceima.",
    position: [35.24, -3.93],
  },
];
const potentialAlerts = [
  {
    type: "fire",
    title: "New Fire Spotted",
    description: "Reports of smoke in Gafsa.",
    position: [34.42, 8.78],
  },
  {
    type: "flood",
    title: "Flash Flood Warning",
    description: "Heavy rain in Alexandria.",
    position: [31.2, 29.91],
  },
  {
    type: "earthquake",
    title: "Seismic Activity",
    description: "Small tremor near Oran.",
    position: [35.69, -0.63],
  },
];

// Icon Definitions (no change)
const iconSize = [38, 38];
const iconAnchor = [19, 38];
const popupAnchor = [0, -38];
const fireIcon = new L.Icon({
  iconUrl: fireIconUrl,
  iconSize,
  iconAnchor,
  popupAnchor,
});
const floodIcon = new L.Icon({
  iconUrl: floodIconUrl,
  iconSize,
  iconAnchor,
  popupAnchor,
});
const earthquakeIcon = new L.Icon({
  iconUrl: earthquakeIconUrl,
  iconSize,
  iconAnchor,
  popupAnchor,
});
const getIcon = (type) => {
  if (type === "fire") return fireIcon;
  if (type === "flood") return floodIcon;
  if (type === "earthquake") return earthquakeIcon;
  return new L.Icon.Default();
};
// --- End Icon Definitions ---

function DashboardPage() {
  const [disasters, setDisasters] = useState(initialDisasters);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [currentFilter, setCurrentFilter] = useState("all");
  const [isAutoZoomEnabled, setIsAutoZoomEnabled] = useState(true);

  // 1. Define the starting VIEW (position + zoom)
  const startView = { position: [25.0, 17.0], zoom: 4 };

  // 2. Rename state to 'selectedView' and initialize it
  const [selectedView, setSelectedView] = useState(startView);

  // Live simulation hook
  useEffect(() => {
    const interval = setInterval(() => {
      const newAlertIndex = Math.floor(Math.random() * potentialAlerts.length);
      const newAlert = potentialAlerts[newAlertIndex];
      const newAlertWithId = { ...newAlert, id: Date.now() };

      setDisasters((currentDisasters) => [newAlertWithId, ...currentDisasters]);

      if (isAutoZoomEnabled) {
        // 3. Set the view with a close-up zoom
        setSelectedView({ position: newAlertWithId.position, zoom: 13 });
      }

      setCurrentFilter("all");
    }, 10000);

    return () => {
      clearInterval(interval);
    };
  }, [isAutoZoomEnabled]);

  // Handlers
  const handleAlertClick = (incident) => {
    // 4. Set the view with a close-up zoom
    setSelectedView({ position: incident.position, zoom: 13 });
    setSelectedIncident(incident);
  };
  const handleBackClick = () => {
    setSelectedIncident(null);
  };

  // 5. NEW: The toggle handler with the zoom-out logic
  const handleToggleChange = () => {
    const newMode = !isAutoZoomEnabled; // Calculate the new mode
    setIsAutoZoomEnabled(newMode); // Set the new mode

    // If we are turning OFF auto-zoom (switching to Monitor Mode)
    if (newMode === false) {
      // 6. Set the view back to the wide startView
      setSelectedView(startView);
    }
  };

  // Filter logic (no change)
  const filteredDisasters = disasters.filter((disaster) => {
    if (currentFilter === "all") return true;
    return disaster.type === currentFilter;
  });

  return (
    <div className="app-layout">
      <Header />

      <div className="main-content">
        {selectedIncident ? (
          <IncidentDetails
            incident={selectedIncident}
            onBack={handleBackClick}
          />
        ) : (
          <Sidebar
            disasters={filteredDisasters}
            onAlertClick={handleAlertClick}
            currentFilter={currentFilter}
            onFilterChange={setCurrentFilter}
          />
        )}

        <div className="map-wrapper">
          <ModeToggle
            isAutoZoomEnabled={isAutoZoomEnabled}
            // 7. Use the new handler
            onToggle={handleToggleChange}
          />

          {/* 8. Set map center and zoom from startView */}
          <MapContainer
            center={startView.position}
            zoom={startView.zoom}
            className="map-container"
          >
            <TileLayer
              attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />

            {filteredDisasters.map((disaster) => (
              <Marker
                key={disaster.id}
                position={disaster.position}
                icon={getIcon(disaster.type)}
              >
                <Popup>
                  <b>{disaster.title}</b>
                  <br />
                  {disaster.description}
                </Popup>
              </Marker>
            ))}

            {/* 9. Pass the new 'selectedView' state to MapController */}
            <MapController view={selectedView} />
          </MapContainer>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
