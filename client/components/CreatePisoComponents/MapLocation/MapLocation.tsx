import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import axios from "axios";
import "leaflet/dist/leaflet.css";
import L from "leaflet"; // Asegúrate de importar L para usar el icono personalizado

interface MapLocationProps {
  address: string;
  width: string;  // Recibe el ancho como una cadena (por ejemplo, "100%" o "500px")
  height: string; // Recibe la altura como una cadena (por ejemplo, "300px" o "100vh")
}

// 🔹 Fix para el icono del marcador
const markerIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  shadowSize: [41, 41],
});

const ChangeView = ({ coordinates }: { coordinates: [number, number] }) => {
  const map = useMap();
  map.setView(coordinates, 16); // Cambiar vista (centrar) cuando cambian las coordenadas, con mayor zoom
  return null;
};

export default function MapLocation({ address, width, height }: MapLocationProps) {
  const [coordinates, setCoordinates] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (!address) return;

    const fetchCoordinates = async () => {
      try {
        const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_KEY;
        const response = await axios.get(
          `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(address)}&apiKey=${apiKey}`
        );

        if (response.data.features.length > 0) {
          const { lat, lon } = response.data.features[0].properties;
          setCoordinates([lat, lon]);
        }
      } catch (error) {
        console.error("Error obteniendo coordenadas:", error);
      }
    };

    fetchCoordinates();
  }, [address]);

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      width: '100%', 
    }}>
      <div style={{ width: width, height: height }}>
        {coordinates ? (
          <MapContainer
            center={coordinates}
            zoom={16} // Zoom aumentado para una vista más cercana
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <ChangeView coordinates={coordinates} />
            <Marker position={coordinates} icon={markerIcon}>
              <Popup>{address}</Popup>
            </Marker>
          </MapContainer>
        ) : (
          <p>Cargando mapa...</p>
        )}
      </div>
    </div>
  );
}
