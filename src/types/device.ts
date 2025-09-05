export type DeviceModel = "basic" | "advanced" | "special";
export type DeviceStatus = "on" | "off";

export interface IDeviceChild {
    id: string;
    name: string;
    offsetMeters: number;
    bearingDeg: number;
    status: DeviceStatus;
}

export interface IDevice {
    id: string;
    name: string;
    lat: number;
    lon: number;
    iconUrl: string;
    model: DeviceModel;
    status: DeviceStatus;
    color?: string;
    draggable?: boolean;
    children?: IDeviceChild[];
}
