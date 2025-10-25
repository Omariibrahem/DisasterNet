import { useEffect } from "react";
import { useMap } from "react-leaflet";

// 1. Expect a 'view' prop, not 'position'
function MapController({ view }) {
  const map = useMap();

  useEffect(() => {
    // 2. Check for view and its properties
    if (view && view.position && view.zoom) {
      // 3. Use both position and zoom from the view prop
      map.flyTo(view.position, view.zoom);
    }
  }, [view]); // Run effect when the whole view object changes

  return null; // This component doesn't render any HTML
}

export default MapController;
