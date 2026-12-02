import type { Axis, DeviceStatus } from '../types/device'

interface HomingControlsProps {
    data: DeviceStatus | null
    isAvailable: boolean
    isStale: boolean
    error: string | null
}

const axes: Axis[] = ['x', 'y', 'z']

const axisStates = {
    homed: { icon: '✓', label: 'Homed' },
    'not-homed': { icon: '○', label: 'Not homed' },
    unknown: { icon: '?', label: 'Unknown' },
} as const

function HomingControls({
    data,
    isAvailable,
    isStale,
    error,
}: HomingControlsProps) {
    const isReady = isAvailable && data?.firmware_state === 'ready'
    const connectionNotice = error
        ? 'Backend connection unavailable.'
        : !isAvailable
            ? 'Machine telemetry is unavailable or out of date.'
            : !isReady
                ? 'Klipper is not ready.'
                : null

    return (
        <article className="control-card homing-card" aria-labelledby="homing-title">
            <h3 id="homing-title">Homing</h3>

            {data && !isStale && !error && (
                <p className="homing-mode">
                    {data.mode === 'simulation'
                        ? 'Simulation — no physical movement'
                        : 'Live hardware mode'}
                </p>
            )}

            <div className="telemetry-warning homing-notice" id="homing-availability">
                {connectionNotice && <div>{connectionNotice}</div>}
                The backend API currently provides telemetry only. Homing commands are unavailable.
            </div>

            <button
                type="button"
                className="homing-primary"
                disabled
                aria-describedby="homing-availability"
            >
                Home all axes
            </button>

            <div className="homing-axis-grid">
                {axes.map((axis) => {
                    const axisLabel = axis.toUpperCase()
                    const state = !isReady
                        ? 'unknown'
                        : data.homed_axes.includes(axis)
                            ? 'homed'
                            : 'not-homed'
                    const { icon, label } = axisStates[state]
                    const statusId = `homing-axis-${axis}`

                    return (
                        <div className="homing-axis" key={axis}>
                            <button
                                type="button"
                                disabled
                                aria-describedby={`${statusId} homing-availability`}
                            >
                                Home {axisLabel}
                            </button>
                            <span className={`axis-state ${state}`} id={statusId}>
                                <span aria-hidden="true">{icon}</span> {label}
                            </span>
                        </div>
                    )
                })}
            </div>
        </article>
    )
}

export default HomingControls
