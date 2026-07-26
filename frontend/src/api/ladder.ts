import { apiClient } from './client'

import type { LadderGenerationRequest, LadderGenerationResponse } from '../types/ladder'

export async function generateLadder(
    request: LadderGenerationRequest,
): Promise<LadderGenerationResponse> {
    const { data } = await apiClient.post<LadderGenerationResponse>('/generate', request)

    return data
}