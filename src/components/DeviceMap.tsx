import { MapContainer, TileLayer } from "react-leaflet";
import type { IDevice } from "../types/device";
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import DeviceMarker from "./DeviceMarker";
interface DeviceMapProps{
    devices: IDevice[]
}

const DeviceMap = ({devices}:DeviceMapProps) => {

    return (
        <>
        {/* Рендерим карту */}
            <MapContainer
                center={[51.505, -0.09]} 
                zoom={13}
                scrollWheelZoom={true}
                style={{
                    height: "100vh",
                    width: "100%",
                }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                />
                {/* Маппим список устройств в компонент DeviceMarker */}
                {
                    devices.map(d=>{
                        const icon = L.icon({
                            iconUrl: d.iconUrl,
                            iconSize: [25, 41],
                            iconAnchor: [12,41],
                            popupAnchor: [1,-34],
                            shadowSize: [41,41]
                        })
                        return <DeviceMarker key={d.id} device={d} icon={icon} />
                    })
                }
                    
            </MapContainer>
        </>
    );
};

export default DeviceMap;