export interface AnimeImageVariant {
  image_url: string
  small_image_url: string
  large_image_url: string
}

export interface AnimeImages {
  jpg: AnimeImageVariant
  webp?: AnimeImageVariant
}

export interface AnimeTitle {
  type: string
  title: string
}

export interface AnimeAired {
  from: string | null
  to: string | null
}

export interface AnimeTrailer {
  url: string | null
  youtube_id: string | null
  images?: {
    maximum_image_url?: string | null
    medium_image_url?: string | null
  }
}

export interface AnimeEntity {
  mal_id: number
  url: string
  images: AnimeImages
  trailer?: AnimeTrailer | null
  approved: boolean
  titles: AnimeTitle[]
  title: string
  title_english: string | null
  title_japanese: string | null
  type: string | null
  source: string | null
  episodes: number | null
  status: string | null
  airing: boolean
  aired: AnimeAired
  duration: string | null
  rating: string | null
  score: number | null
  scored_by: number | null
  rank: number | null
  popularity: number | null
  members: number | null
  favorites: number | null
  synopsis: string | null
  background: string | null
  season: string | null
  year: number | null
  broadcast?: {
    day: string | null
    time: string | null
  } | null
  producers?: { mal_id: number; name: string }[]
  licensors?: { mal_id: number; name: string }[]
  studios?: { mal_id: number; name: string }[]
  genres?: { mal_id: number; name: string }[]
  themes?: { mal_id: number; name: string }[]
  demographics?: { mal_id: number; name: string }[]
}

export interface AnimePagination {
  last_visible_page: number
  has_next_page: boolean
  current_page?: number
  items: {
    count: number
    total: number
    per_page: number
  }
}

export interface AnimeSearchResponse {
  data: AnimeEntity[]
  pagination: AnimePagination
}

export interface AnimeDetailResponse {
  data: AnimeEntity
}
