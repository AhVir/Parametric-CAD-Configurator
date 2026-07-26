import type { ChangeEvent } from 'react'

interface NumberControlProps {
    id: string
    label: string
    value: number
    unit: string
    description: string
    min: number
    max: number
    step: number
    onChange: (value: number) => void
}

export function NumberControl({
    id,
    label,
    value,
    unit,
    description,
    min,
    max,
    step,
    onChange,
}: NumberControlProps) {
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const nextValue = Number(event.target.value)

        if (Number.isNaN(nextValue)) {
            return
        }

        onChange(nextValue)
    }

    return (
        <label className="number-control" htmlFor={id}>
            <div className="number-control__header">
                <span className="number-control__label">{label}</span>
                <span className="number-control__value">
                    {value}
                    {unit}
                </span>
            </div>
            <input
                className="number-control__input"
                id={id}
                type="number"
                inputMode="numeric"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={handleChange}
            />
            <p className="number-control__description">{description}</p>
            <div className="number-control__bounds">
                <span>
                    Min {min}
                    {unit}
                </span>
                <span>
                    Max {max}
                    {unit}
                </span>
                <span>
                    Step {step}
                    {unit}
                </span>
            </div>
        </label>
    )
}
