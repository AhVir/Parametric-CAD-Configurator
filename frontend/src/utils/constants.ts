import type {
    LadderDimensions,
    LadderFieldDefinition,
    LadderGenerationRequest,
    ProductDefinition,
} from '../types/ladder'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'
export const DEFAULT_VIEWER_FILE_PATH = '/output/ladder.stl'
export const DEFAULT_VIEWER_FILE_URL = `${API_BASE_URL}${DEFAULT_VIEWER_FILE_PATH}`

export function resolveBackendUrl(path: string): string {
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path
    }

    return `${API_BASE_URL}${path}`
}

export const MM_TO_WORLD = 0.001
export const WORLD_TO_MM = 1000

export const PRIMARY_PRODUCT_ID = 'ladder'

export const DEFAULT_LADDER_DIMENSIONS: LadderDimensions = {
    height: 3.1,
    width: 0.52,
    rungSpacing: 0.28,
    railRadius: 0.035,
    rungRadius: 0.022,
}

export const DEFAULT_LADDER_REQUEST: LadderGenerationRequest = {
    height: 3100,
    width: 520,
    rail_diameter: 70,
    rung_diameter: 44,
    rung_spacing: 280,
}

export const LADDER_REQUEST_FIELD_DEFINITIONS: LadderFieldDefinition[] = [
    {
        key: 'height',
        label: 'Ladder height',
        description: 'Clear ladder height used by the STEP generator.',
        unit: ' mm',
        min: 2200,
        max: 7000,
        step: 10,
    },
    {
        key: 'width',
        label: 'Overall width',
        description: 'Overall frame width for the industrial ladder.',
        unit: ' mm',
        min: 350,
        max: 900,
        step: 5,
    },
    {
        key: 'rail_diameter',
        label: 'Rail diameter',
        description: 'Diameter of the vertical side rails.',
        unit: ' mm',
        min: 25,
        max: 90,
        step: 1,
    },
    {
        key: 'rung_diameter',
        label: 'Rung diameter',
        description: 'Diameter of each rung member.',
        unit: ' mm',
        min: 20,
        max: 60,
        step: 1,
    },
    {
        key: 'rung_spacing',
        label: 'Rung spacing',
        description: 'Center-to-center rung spacing used by the STEP generator.',
        unit: ' mm',
        min: 180,
        max: 350,
        step: 5,
    },
]

export const PRODUCT_CATALOG: ProductDefinition[] = [
    {
        id: 'ladder',
        name: 'Industrial Vertical Ladder',
        description: 'Initial product family in the configurator roadmap.',
        status: 'active',
    },
    {
        id: 'stairs',
        name: 'Stairs',
        description: 'Planned future product family.',
        status: 'planned',
    },
    {
        id: 'bridges',
        name: 'Bridges',
        description: 'Planned future product family.',
        status: 'planned',
    },
    {
        id: 'platforms',
        name: 'Platforms',
        description: 'Planned future product family.',
        status: 'planned',
    },
]
