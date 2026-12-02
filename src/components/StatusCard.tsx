
interface StatusCardProps {
    title: string
    value: string
    description: string
}

function StatusCard({
    title,
    value,
    description,
}: StatusCardProps) {
    return (
        <article className="status-card">
            <p className="status-card-title">{title}</p>

            <h2 className="status-card-value">{value}</h2>

            <p className="status-card-description">
                {description}
            </p>
        </article>
    )
}

export default StatusCard
