import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { Header } from "./components/Header";
import { MapView } from "./components/MapView";
import { ThemeToggle } from "./components/ThemeToggle";
import { useTheme } from "./useTheme";
import type { EpdgMarker } from "./types";

function App() {
  const [markers, setMarkers] = useState<EpdgMarker[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [theme, toggleTheme] = useTheme();
  // ISO code of the operator country to show, or "" for all countries.
  const [selectedIso, setSelectedIso] = useState("");

  const visibleMarkers = useMemo(
    () => (markers && selectedIso ? markers.filter((m) => m.iso === selectedIso) : markers),
    [markers, selectedIso],
  );

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/markers.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        return res.json();
      })
      .then(setMarkers)
      .catch((err) => setError(String(err)));
  }, []);

  return (
    <div className="app">
      <Header
        markers={markers ?? []}
        visibleMarkers={visibleMarkers ?? []}
        selectedIso={selectedIso}
        onSelectIso={setSelectedIso}
      />
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
      {error && <div className="banner banner--error">Failed to load scan data: {error}</div>}
      {visibleMarkers && <MapView markers={visibleMarkers} theme={theme} fitToMarkers={selectedIso !== ""} />}
    </div>
  );
}

export default App;
