import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Polygon } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import style from "./LocationAproximation.module.css";

interface LocationAproximationProps {
  coordinates: [number, number][];
  visible: boolean;
  onClose: () => void;
}

export default function LocationAproximation({
  coordinates,
  visible,
  onClose,
}: LocationAproximationProps) {
  const [showUI, setShowUI] = useState(false);

  useEffect(() => {
    if (visible) {
      setShowUI(true); // Montar con animación de entrada
    } else {
      const timer = setTimeout(() => setShowUI(false), 300); // Esperar animación de salida
      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!visible && !showUI) return null;

  const center = coordinates.reduce(
    (acc, [lat, lng]) => [acc[0] + lat / coordinates.length, acc[1] + lng / coordinates.length],
    [0, 0]
  );

  return (
    <div className={`${style.overlay} ${!visible ? style.hidden : ""}`}>
      <button className={style.closeButton} onClick={onClose}>❌</button>
      <MapContainer center={center} zoom={15} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Polygon positions={coordinates} pathOptions={{ color: "blue" }} />
      </MapContainer>
    </div>
  );
}
