interface LoadingProps {
    label?: string
}

export function Loading({ label = 'Loading' }: LoadingProps) {
    return (
        <span className="loading" aria-live="polite" aria-label={label}>
            <span className="loading__spinner" aria-hidden="true" />
            <span>{label}</span>
        </span>
    )
}
