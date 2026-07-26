export interface LadderDimensions {
    height: number
    width: number
    rungSpacing: number
    railRadius: number
    rungRadius: number
}

export type LadderDimensionKey = keyof LadderDimensions

export interface LadderGenerationRequest {
    height: number
    width: number
    rail_diameter: number
    rung_diameter: number
    rung_spacing: number
}

export interface LadderGenerationResponse {
    status: string
    step_file: string
    viewer_file: string
}

export interface LadderFieldDefinition {
    key: keyof LadderGenerationRequest
    label: string
    description: string
    unit: string
    min: number
    max: number
    step: number
}

export interface LadderPreviewMetrics {
    rungCount: number
    estimatedRisePerRung: number
    clearWidth: number
}

export interface ProductDefinition {
    id: string
    name: string
    description: string
    status: 'active' | 'planned'
}
