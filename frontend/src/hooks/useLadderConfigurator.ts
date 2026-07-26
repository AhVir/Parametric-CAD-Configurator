import axios from 'axios'
import { useMemo, useState } from 'react'

import { generateLadder } from '../api/ladder'
import {
    DEFAULT_LADDER_REQUEST,
    DEFAULT_VIEWER_FILE_URL,
    LADDER_REQUEST_FIELD_DEFINITIONS,
    MM_TO_WORLD,
    resolveBackendUrl,
} from '../utils/constants'
import type {
    LadderDimensions,
    LadderGenerationRequest,
    LadderGenerationResponse,
    LadderPreviewMetrics,
} from '../types/ladder'

interface LadderConfiguratorState {
    request: LadderGenerationRequest
    previewDimensions: LadderDimensions
    previewMetrics: LadderPreviewMetrics
    generationResponse: LadderGenerationResponse | null
    viewerUrl: string
    isGenerating: boolean
    errorMessage: string | null
    isRequestValid: boolean
    setFieldValue: <K extends keyof LadderGenerationRequest>(field: K, value: number) => void
    resetConfig: () => void
    generateModel: () => Promise<void>
    retryGenerate: () => Promise<void>
    reloadViewer: () => void
}

function buildPreviewDimensions(request: LadderGenerationRequest): LadderDimensions {
    return {
        height: request.height * MM_TO_WORLD,
        width: request.width * MM_TO_WORLD,
        rungSpacing: request.rung_spacing * MM_TO_WORLD,
        railRadius: (request.rail_diameter * MM_TO_WORLD) / 2,
        rungRadius: (request.rung_diameter * MM_TO_WORLD) / 2,
    }
}

function buildPreviewMetrics(request: LadderGenerationRequest): LadderPreviewMetrics {
    return {
        rungCount: Math.max(2, Math.floor((request.height - request.rung_spacing * 0.5) / request.rung_spacing)),
        estimatedRisePerRung: request.rung_spacing * MM_TO_WORLD,
        clearWidth: request.width * MM_TO_WORLD,
    }
}

function resolveErrorMessage(error: unknown): string {
    if (axios.isAxiosError<{ detail?: string; message?: string }>(error)) {
        const payload = error.response?.data

        return payload?.detail ?? payload?.message ?? error.message
    }

    if (error instanceof Error) {
        return error.message
    }

    return 'Unable to generate the ladder model.'
}

export function useLadderConfigurator(): LadderConfiguratorState {
    const [request, setRequest] = useState<LadderGenerationRequest>(DEFAULT_LADDER_REQUEST)
    const [generationResponse, setGenerationResponse] = useState<LadderGenerationResponse | null>(null)
    const [viewerUrl, setViewerUrl] = useState<string>(DEFAULT_VIEWER_FILE_URL)
    const [isGenerating, setIsGenerating] = useState(false)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)

    const previewDimensions = useMemo(() => buildPreviewDimensions(request), [request])
    const previewMetrics = useMemo(() => buildPreviewMetrics(request), [request])
    const isRequestValid = useMemo(() => {
        return LADDER_REQUEST_FIELD_DEFINITIONS.every((field) => {
            const value = request[field.key]

            return value >= field.min && value <= field.max
        })
    }, [request])

    const setFieldValue = <K extends keyof LadderGenerationRequest>(field: K, value: number) => {
        setRequest((currentRequest) => ({
            ...currentRequest,
            [field]: value,
        }))
    }

    const resetConfig = () => {
        setRequest(DEFAULT_LADDER_REQUEST)
        setGenerationResponse(null)
        setViewerUrl(DEFAULT_VIEWER_FILE_URL)
        setErrorMessage(null)
    }

    const executeGeneration = async (nextRequest: LadderGenerationRequest) => {
        setIsGenerating(true)
        setErrorMessage(null)

        try {
            const response = await generateLadder(nextRequest)
            setGenerationResponse(response)
            setViewerUrl(`${resolveBackendUrl(response.viewer_file)}?v=${Date.now()}`)
        } catch (error) {
            if (axios.isAxiosError(error) && error.code === 'ECONNABORTED') {
                setErrorMessage('Request timed out. The backend is taking too long to generate the model.')
            } else {
                setErrorMessage(resolveErrorMessage(error))
            }
        } finally {
            setIsGenerating(false)
        }
    }

    const generateModel = async () => {
        if (!isRequestValid) {
            setErrorMessage('Please keep all parameters inside the allowed ranges before generating.')
            return
        }

        await executeGeneration(request)
    }

    const retryGenerate = async () => {
        await generateModel()
    }

    const reloadViewer = () => {
        if (!generationResponse) {
            setViewerUrl(`${DEFAULT_VIEWER_FILE_URL}?v=${Date.now()}`)

            return
        }

        setViewerUrl(`${resolveBackendUrl(generationResponse.viewer_file)}?v=${Date.now()}`)
    }

    return {
        request,
        previewDimensions,
        previewMetrics,
        generationResponse,
        viewerUrl,
        isGenerating,
        errorMessage,
        isRequestValid,
        setFieldValue,
        resetConfig,
        generateModel,
        retryGenerate,
        reloadViewer,
    }
}
