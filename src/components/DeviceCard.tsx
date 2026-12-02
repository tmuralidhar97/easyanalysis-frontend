
interface DeviceCardProps {
    name: string
    model: string
    description: string
    status: 'online' | 'offline' | 'unknown' | 'simulation'
}

function DeviceCard({
    name,
    model,
    description,
    status,
}: DeviceCardProps) {
    return (
        <article className="device-card">
            <div className="device-card-header">
                <h3>{name}</h3>

                <span className={`device-status ${status}`}>
                    {status}
                </span>
            </div>

            <p className="device-model">{model}</p>

            <p className="device-description">
                {description}
            </p>

            <div className="device-card-footer">
                <button className="details-button" disabled>
                    View details
                </button>
            </div>
        </article>
    )
}

export default DeviceCard
