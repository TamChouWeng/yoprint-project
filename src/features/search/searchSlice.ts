import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { searchAnime } from '../../api/jikan'
import type { AnimeEntity, AnimeSearchResponse } from '../../types/anime'
import type { RootState } from '../../store'

type SearchStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

interface SearchState {
  query: string
  page: number
  perPage: number
  results: AnimeEntity[]
  totalPages: number
  totalCount: number
  status: SearchStatus
  error: string | null
  lastUpdatedAt: string | null
}

const initialState: SearchState = {
  query: '',
  page: 1,
  perPage: 12,
  results: [],
  totalPages: 0,
  totalCount: 0,
  status: 'idle',
  error: null,
  lastUpdatedAt: null,
}

type SearchThunkArgs = {
  query: string
  page: number
}

type SearchRejectValue = {
  message: string
  aborted?: boolean
}

let activeSearchAbortController: AbortController | null = null

export const fetchAnimeSearch = createAsyncThunk<
  AnimeSearchResponse & { requestedPage: number; requestedQuery: string },
  SearchThunkArgs,
  { state: RootState; rejectValue: SearchRejectValue }
>('search/fetchAnimeSearch', async ({ query, page }, { getState, rejectWithValue }) => {
  const trimmedQuery = query.trim()

  if (!trimmedQuery) {
    return rejectWithValue({ message: 'Query is empty' })
  }

  const {
    search: { perPage },
  } = getState()

  try {
    if (activeSearchAbortController) {
      activeSearchAbortController.abort()
    }

    const controller = new AbortController()
    activeSearchAbortController = controller

    const response = await searchAnime(trimmedQuery, page, controller.signal, perPage)

    if (activeSearchAbortController === controller) {
      activeSearchAbortController = null
    }

    return {
      ...response,
      requestedPage: page,
      requestedQuery: trimmedQuery,
    }
  } catch (error) {
    if (activeSearchAbortController) {
      activeSearchAbortController = null
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      return rejectWithValue({ message: 'Search aborted', aborted: true })
    }

    const message = error instanceof Error ? error.message : 'Unknown error'
    return rejectWithValue({ message })
  }
})

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      const nextQuery = action.payload
      if (state.query !== nextQuery) {
        state.query = nextQuery
        state.page = 1
      }
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload
    },
    clearResults(state) {
      state.results = []
      state.totalPages = 0
      state.totalCount = 0
      state.status = 'idle'
      state.error = null
      state.lastUpdatedAt = null
      state.page = 1
    },
    setPerPage(state, action: PayloadAction<number>) {
      state.perPage = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnimeSearch.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchAnimeSearch.fulfilled, (state, action) => {
        const {
          data,
          pagination,
          requestedPage,
          requestedQuery,
        } = action.payload

        if (state.query.trim() !== requestedQuery.trim()) {
          return
        }

        state.status = 'succeeded'
        state.query = requestedQuery
        state.page = requestedPage
        state.results = data
        state.totalPages = pagination.last_visible_page
        state.totalCount = pagination.items.total
        state.lastUpdatedAt = new Date().toISOString()
        state.error = null
      })
      .addCase(fetchAnimeSearch.rejected, (state, action) => {
        if (action.payload?.aborted) {
          state.status = state.results.length ? 'succeeded' : 'idle'
          return
        }

        state.status = 'failed'
        state.error = action.payload?.message ?? action.error.message ?? 'Search failed'
      })
  },
})

export const { setQuery, setPage, clearResults, setPerPage } = searchSlice.actions
export const searchReducer = searchSlice.reducer

export const selectSearchState = (state: RootState) => state.search
export const selectSearchResults = (state: RootState) => state.search.results

export const cancelActiveSearchRequest = () => {
  if (activeSearchAbortController) {
    activeSearchAbortController.abort()
    activeSearchAbortController = null
  }
}
