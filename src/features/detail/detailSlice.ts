import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getAnimeById } from '../../api/jikan'
import type { AnimeEntity } from '../../types/anime'
import type { RootState } from '../../store'

type DetailStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

interface DetailState {
  anime: AnimeEntity | null
  status: DetailStatus
  error: string | null
  animeId: number | null
}

const initialState: DetailState = {
  anime: null,
  status: 'idle',
  error: null,
  animeId: null,
}

type DetailRejectValue = {
  message: string
  aborted?: boolean
}

let activeDetailAbortController: AbortController | null = null

export const fetchAnimeDetail = createAsyncThunk<
  { data: AnimeEntity; requestedId: number },
  number,
  { rejectValue: DetailRejectValue }
>('detail/fetchAnimeDetail', async (id, { rejectWithValue }) => {
  try {
    if (activeDetailAbortController) {
      activeDetailAbortController.abort()
    }

    const controller = new AbortController()
    activeDetailAbortController = controller

    const response = await getAnimeById(id, controller.signal)

    if (activeDetailAbortController === controller) {
      activeDetailAbortController = null
    }

    return { data: response.data, requestedId: id }
  } catch (error) {
    if (activeDetailAbortController) {
      activeDetailAbortController = null
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      return rejectWithValue({ message: 'Detail request aborted', aborted: true })
    }

    const message = error instanceof Error ? error.message : 'Failed to load anime'
    return rejectWithValue({ message })
  }
})

const detailSlice = createSlice({
  name: 'detail',
  initialState,
  reducers: {
    resetDetail(state) {
      state.anime = null
      state.status = 'idle'
      state.error = null
      state.animeId = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnimeDetail.pending, (state, action) => {
        state.status = 'loading'
        state.error = null
        state.animeId = action.meta.arg
      })
      .addCase(fetchAnimeDetail.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.anime = action.payload.data
        state.animeId = action.payload.requestedId
        state.error = null
      })
      .addCase(fetchAnimeDetail.rejected, (state, action) => {
        if (action.payload?.aborted) {
          state.status = state.anime ? 'succeeded' : 'idle'
          return
        }

        state.status = 'failed'
        state.error = action.payload?.message ?? action.error.message ?? 'Failed to load anime'
      })
  },
})

export const { resetDetail } = detailSlice.actions
export const detailReducer = detailSlice.reducer

export const selectDetailState = (state: RootState) => state.detail

export const cancelActiveDetailRequest = () => {
  if (activeDetailAbortController) {
    activeDetailAbortController.abort()
    activeDetailAbortController = null
  }
}
