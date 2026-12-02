
import { Link } from 'react-router-dom'
import DeviceTelemetry from '../components/DeviceTelemetry'
import HomingControls from '../components/HomingControls'
import { useDeviceStatus } from '../hooks/useDeviceStatus'

function P1Device() {
    const device = useDeviceStatus()

    return (
        <div className="p1-device-page">
            <Link to="/devices" className="back-link">
                ← Back to devices
            </Link>

            <h1>P1 — Sample Preparation</h1>

            <p className="page-description">
                Sovol SV08 laboratory automation station
            </p>

            <DeviceTelemetry
                data={device.data}
                loading={device.loading}
                error={device.error}
                isStale={device.isStale}
            />

            <section className="control-section">
                <h2 className="section-title">
                    Machine controls
                </h2>

                <div className="control-grid">
                    <HomingControls
                        data={device.data}
                        isAvailable={device.isAvailable}
                        isStale={device.isStale}
                        error={device.error}
                    />

                    <article className="control-card">
                        <h3>Manual movement</h3>
                        <p>Controlled X, Y and Z positioning.</p>
                        <button disabled>Move toolhead</button>
                    </article>

                    <article className="control-card">
                        <h3>Syringe control</h3>
                        <p>Sample aspiration and dispensing.</p>
                        <button disabled>Control syringe</button>
                    </article>

                    <article className="control-card">
                        <h3>Pipette management</h3>
                        <p>Automated pipette disposal.</p>
                        <button disabled>Eject pipette</button>
                    </article>
                </div>
            </section>
        </div>
    )
}

export default P1Device
