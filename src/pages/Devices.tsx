
import { Link } from 'react-router-dom'
import { useDeviceStatus } from '../hooks/useDeviceStatus'

function Devices() {
    const device = useDeviceStatus()

    const status = device.loading
        ? 'Connecting'
        : device.isAvailable
            ? device.data?.mode === 'simulation'
                ? 'Simulation'
                : 'Connected'
            : 'Unavailable'

    return (
        <div className="devices-page">
            <h1>Devices</h1>

            <p className="page-description">
                Monitor and manage laboratory automation equipment.
            </p>

            <div className="device-grid">
                <article className="device-card">
                    <div className="device-card-header">
                        <h3>P1</h3>

                        <span
                            className={`device-status ${device.isAvailable
                                    ? device.data?.mode === 'simulation'
                                        ? 'simulation'
                                        : 'online'
                                    : device.loading
                                        ? 'unknown'
                                        : 'offline'
                                }`}
                        >
                            {status}
                        </span>
                    </div>

                    <p>Sovol SV08</p>
                    <p>Original sample preparation</p>

                    <Link
                        to="/devices/p1"
                        className="device-link"
                    >
                        Open device
                    </Link>
                </article>

                <article className="device-card">
                    <h3>P2</h3>
                    <p>Sovol SV08</p>
                    <p>Stock solution and micropollutant addition</p>
                    <button disabled>Not configured</button>
                </article>

                <article className="device-card">
                    <h3>Pick & Place</h3>
                    <p>Sovol SV08 Max</p>
                    <p>Rack and cuvette transportation</p>
                    <button disabled>Not configured</button>
                </article>
            </div>
        </div>
    )
}

export default Devices
