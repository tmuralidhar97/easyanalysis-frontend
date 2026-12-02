
import StatusCard from '../components/StatusCard'
import DeviceCard from '../components/DeviceCard'
import DeviceTelemetry from '../components/DeviceTelemetry'
import { useDeviceStatus } from '../hooks/useDeviceStatus'

function Dashboard() {

    const device = useDeviceStatus()

    return (
        <section className="dashboard">
            <h1>Dashboard</h1>

            <p className="page-description">
                Monitor and manage laboratory operations.
            </p>

            <div className="status-grid">
                <StatusCard
                    title="P1 connection"
                    value={
                        device.loading
                            ? 'Connecting'
                            : device.isAvailable
                                ? device.data?.mode === 'simulation'
                                    ? 'Simulation'
                                    : 'Connected'
                                : 'Unavailable'
                    }
                    description="P1 communication status"
                />
            </div>

            <section className="equipment-section">
                <h2 className="section-title">
                    Equipment overview
                </h2>

                <p className="section-description">
                    Monitor individual automation stations.
                </p>

                <div className="device-grid">
                    <DeviceCard
                        name="P1"
                        model="Sovol SV08"
                        description="Original sample preparation"
                        status={
                            device.isAvailable
                                ? device.data?.mode === 'simulation'
                                    ? 'simulation'
                                    : 'online'
                                : device.loading
                                    ? 'unknown'
                                    : 'offline'
                        }
                    />
                </div>
            </section>

            <DeviceTelemetry
                data={device.data}
                loading={device.loading}
                error={device.error}
                isStale={device.isStale}
            />

            <section className="activity-section">
                <h2 className="section-title">
                    Recent activity
                </h2>

                <p className="section-description">
                    Activity monitoring is not yet connected.
                </p>
            </section>
        </section>
    )
}

export default Dashboard
