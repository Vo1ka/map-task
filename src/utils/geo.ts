// Смещение точки на заданное расстояние
export function offsetLatLon(lat: number, lon: number, offsetMeters: number, bearingDeg: number) {
    const toRad = (deg: number) => deg * Math.PI / 180;
    const R_lat = 111_320; // м на градус широты (приближённо)
    const latRad = toRad(lat);
    const theta = toRad(bearingDeg);

    const dx = offsetMeters * Math.sin(theta); // восток (+), запад (-)
    const dy = offsetMeters * Math.cos(theta); // север (+), юг (-)

    const dLat = dy / R_lat;
    const dLon = dx / (R_lat * Math.cos(latRad));

    return [lat + dLat, lon + dLon] as const;
}