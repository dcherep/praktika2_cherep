import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useTheme } from '../context/ThemeContext';

// Фикс иконок Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export const MapPage = () => {
    const { theme } = useTheme();

    // Координаты Новосибирска
    const novosibirskCoords: [number, number] = [55.0084, 82.9357];

    const mapStyle = {
        height: '600px',
        width: '100%',
        borderRadius: '16px',
        border: theme === 'dark' ? '2px solid #444' : '2px solid #ddd',
    };

    return (
        <div>
            <h2 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "20px", color: theme === "dark" ? "#fff" : "#333" }}>
                🗺️ Карта
            </h2>
            <p style={{ marginBottom: "20px", color: theme === 'dark' ? '#aaa' : '#666' }}>
                📍 Вы находитесь в <strong>Новосибирске</strong>
            </p>
            <MapContainer
                center={novosibirskCoords}
                zoom={12}
                style={mapStyle}
                scrollWheelZoom={true}
            >
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                />
                <Marker position={novosibirskCoords}>
                    <Popup>
                        <strong>📍 Новосибирск</strong><br />
                        Вы здесь
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    );
};

export default MapPage;