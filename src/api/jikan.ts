import type { AnimeDetailResponse, AnimeSearchResponse } from '../types/anime'

const BASE_URL = 'https://api.jikan.moe/v4'

const buildUrl = (path: string, params?: Record<string, string | number | undefined>) => {
  const url = new URL(`${BASE_URL}${path}`)
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && `${value}`.length > 0) {
        url.searchParams.append(key, String(value))
      }
    })
  }
  return url.toString()
}

export const searchAnime = async (
  query: string,
  page: number,
  signal?: AbortSignal,
  limit = 12,
): Promise<AnimeSearchResponse> => {
  const url = buildUrl('/anime', {
    q: query,
    page,
    limit,
    order_by: 'score',
    sort: 'desc',
  })

  const response = await fetch(url, {
    signal,
    headers: {
      Accept: 'application/json',
    },
  })

  if (!response.ok) {
    const message = `Failed to fetch anime (status ${response.status})`
    throw new Error(message)
  }

  return response.json()
}

export const getAnimeById = async (id: number, signal?: AbortSignal): Promise<AnimeDetailResponse> => {
  const url = buildUrl(`/anime/${id}/full`)
  const response = await fetch(url, {
    signal,
    headers: {
      Accept: 'application/json',
    },
  })

  if (!response.ok) {
    const message = `Failed to fetch anime detail (status ${response.status})`
    throw new Error(message)
  }

  return response.json()
}
