import { Marker, Popup, useMap } from "react-leaflet"
import type { IDevice } from "../types/device"
import L from 'leaflet'
import { offsetLatLon } from "../utils/geo";
interface DeviceMarkerProps {
    device: IDevice;
    icon: L.Icon;
}
// Размер иконок для children
const CHILD_ICON_SIZE = {
    iconSize: [18, 30] as [number, number],
    iconAnchor: [9, 30] as [number, number],
    popupAnchor: [0, -26] as [number, number],
    shadowSize: [30, 30] as [number, number],
}

const DeviceMarker = ({device, icon}:DeviceMarkerProps) => {
    const map = useMap();
    
    function makeChildIconFrom(iconUrl: string, shadowUrl?: string){
        return L.icon({
            iconUrl,
            shadowUrl,
            ...CHILD_ICON_SIZE
        }) 
    }
    //Получаем иконку для children от device.iconUrl
    const childIcon = device.iconUrl ? makeChildIconFrom(device.iconUrl) : icon;
    return(
        <>
        {/* Маркер-родитель */}
            <Marker 
            position={[device.lat, device.lon]} 
            icon={icon}
            draggable={!!device.draggable}
            eventHandlers={{
                // обработка для draggble маркера
                dragend: (e) =>{
                    const target = e.target as L.Marker;
                    const {lat, lng} = target.getLatLng();
                    console.log(`[dragend] ${device.id}:`, lat.toFixed(6), lng.toFixed(6))

                },
                //обработка дабл клика - центрируем и увеличиваем зум
                dblclick: (e)=>{
                    e.originalEvent.stopPropagation();
                    const targetZoom = Math.min(map.getZoom() + 2, 16);
                    map.setView([device.lat, device.lon], targetZoom, {animate:true})
                }
            }}>
                {/* Вывод информации о девайсе */}
                <Popup className="device-popup">
                    <div className="title">{device.name}</div>
                    <div className="meta">
                        <span>Model:</span>
                        <span className="value">{device.model}</span>
                        <span>Status:</span>
                        <span>
                            <span className={`badge ${device.status}`}>{device.status.toUpperCase()}</span>
                        </span>
                    </div>
                </Popup>
            </Marker>
            {/* Если есть children - маппим, иначе null */}
            {device.children?.length ? 
            device.children.map((child)=> {
                const [latC, lonC] = offsetLatLon(
                    device.lat,
                    device.lon,
                    child.offsetMeters,
                    child.bearingDeg
                );
                return(
                    <Marker
                    key={child.id}
                    position={[latC, lonC]}
                    icon={childIcon}
                    draggable={false}
                    eventHandlers={{
                        dblclick: (e)=>{
                        e.originalEvent.stopPropagation();
                        const targetZoom = Math.min(map.getZoom() + 2, 16)
                        map.setView([device.lat, device.lon], targetZoom, {animate:true})
                        }
                }}>
                    <Popup className="device-popup">
                        <div className="title">{device.name}</div>
                        <span>Status:</span>
                        <span>
                            <span className={`badge ${device.status}`}>{device.status.toUpperCase()}</span>
                        </span>
                    </Popup>
                </Marker>
                )
            })
        : null}
        </>
    )
}

export default DeviceMarker;