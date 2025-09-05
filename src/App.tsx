
import './App.css'
import DeviceMap from './components/DeviceMap'
import type { IDevice } from './types/device'
import devicesData from './data/device.json'

function App() {
  const devices = devicesData as IDevice[];
  return (
    <>
    <DeviceMap devices={devices} />
    </>
  )
}

export default App
