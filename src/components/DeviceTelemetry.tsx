
import type { Axis, DeviceStatus } from '../types/device'

interface DeviceTelemetryProps {
  data: DeviceStatus | null
  loading: boolean
  error: string | null
  isStale: boolean
}

const axes: Axis[] = ['x', 'y', 'z']

function DeviceTelemetry({
  data,
  loading,
  error,
  isStale,
}: DeviceTelemetryProps) {
  const available =
    data?.connected === true &&
    !isStale &&
    !error

  const ready =
    available && data?.firmware_state === 'ready'

  const allHomed =
    ready &&
    axes.every((axis) => data?.homed_axes.includes(axis))

  return (
    <section className="telemetry-panel">
      <div className="telemetry-header">
        <div>
          <h2 className="section-title">
            P1 — Machine telemetry
          </h2>

          <p className="section-description">
            Automatic device monitoring
          </p>
        </div>

        <span
          className={`device-status ${available
              ? data?.mode === 'simulation'
                ? 'simulation'
                : 'online'
              : 'unknown'
            }`}
        >
          {loading
            ? 'Connecting'
            : available
              ? data?.mode === 'simulation'
                ? 'Simulation'
                : 'Connected'
              : 'Unavailable'}
        </span>
      </div>

      {error && (
        <div className="telemetry-warning" role="alert">
          Communication error: {error}
        </div>
      )}

      {!loading && !error && !available && (
        <div className="telemetry-warning">
          Device information is unavailable or outdated.
        </div>
      )}

      <div className="telemetry-info-grid">
        <div>
          <span>Operating mode</span>
          <strong>{available ? data?.mode : '—'}</strong>
        </div>

        <div>
          <span>Firmware state</span>
          <strong>
            {available ? data?.firmware_state ?? 'Unknown' : '—'}
          </strong>
        </div>

        <div>
          <span>Job state</span>
          <strong>
            {available ? data?.job_state ?? 'Unknown' : '—'}
          </strong>
        </div>

        <div>
          <span>Motion control</span>
          <strong>Disabled</strong>
        </div>
      </div>

      <h3 className="telemetry-subtitle">
        Toolhead position
      </h3>

      <div className="coordinate-grid">
        {axes.map((axis) => {
          const homed =
            ready && data?.homed_axes.includes(axis)

          return (
            <div className="coordinate-card" key={axis}>
              <span className="coordinate-label">
                {axis.toUpperCase()} axis
              </span>

              <strong className="coordinate-value">
                {ready && data?.position
                  ? data.position[axis].toFixed(3)
                  : '—'}
              </strong>

              <span className="coordinate-unit">mm</span>

              <span
                className={`axis-state ${homed ? 'homed' : 'not-homed'
                  }`}
              >
                {!ready
                  ? 'Unknown'
                  : homed
                    ? 'Homed'
                    : 'Not homed'}
              </span>
            </div>
          )
        })}
      </div>

      {ready && !allHomed && (
        <div className="telemetry-warning">
          Axes are not fully homed. Reported coordinates
          must not be used for automated movement.
        </div>
      )}

      {available && data?.mode === 'simulation' && (
        <div className="telemetry-warning">
          Simulation mode — no physical machine readings.
        </div>
      )}

      <div className="telemetry-footer">
        <span>
          {data
            ? `Last observation: ${new Date(
              data.observed_at,
            ).toLocaleTimeString()}`
            : 'Waiting for device information'}
        </span>

        <span>Automatic refresh: 2 seconds</span>
      </div>
    </section>
  )
}

export default DeviceTelemetry
