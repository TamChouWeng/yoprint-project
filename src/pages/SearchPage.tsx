import { useEffect, useMemo, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Fade from '@mui/material/Fade'
import Grid2 from '@mui/material/Unstable_Grid2'
import LinearProgress from '@mui/material/LinearProgress'
import Pagination from '@mui/material/Pagination'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { AnimeCard } from '../components/AnimeCard'
import { AnimeGridSkeleton } from '../components/AnimeGridSkeleton'
import { EmptyState } from '../components/EmptyState'
import { SearchInput } from '../components/SearchInput'
import { SearchSummary } from '../components/SearchSummary'
import { cancelActiveSearchRequest, clearResults, fetchAnimeSearch, selectSearchState, setPage, setQuery } from '../features/search/searchSlice'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useAppDispatch, useAppSelector } from '../store/hooks'

export const SearchPage = () => {
  const dispatch = useAppDispatch()
  const { query, page, results, totalPages, totalCount, status, error, perPage } =
    useAppSelector(selectSearchState)

  const [inputValue, setInputValue] = useState(query)
  const debouncedValue = useDebouncedValue(inputValue, 250)

  useEffect(() => {
    setInputValue(query)
  }, [query])

  useEffect(() => {
    const trimmed = debouncedValue.trim()

    if (!trimmed) {
      cancelActiveSearchRequest()
      if (query) {
        dispatch(setQuery(''))
      }
      dispatch(clearResults())
      return
    }

    dispatch(setQuery(trimmed))
  }, [debouncedValue, dispatch, query])

  useEffect(() => {
    if (!query.trim()) {
      return
    }

    void dispatch(fetchAnimeSearch({ query, page }))
  }, [dispatch, query, page])

  useEffect(() => {
    return () => {
      cancelActiveSearchRequest()
    }
  }, [])

  const handlePageChange = (_event: React.ChangeEvent<unknown>, nextPage: number) => {
    if (nextPage === page) {
      return
    }
    dispatch(setPage(nextPage))
  }

  const showSkeleton = status === 'loading' && results.length === 0
  const showResults = results.length > 0
  const showEmptyState = status === 'succeeded' && !results.length && query.trim().length > 0

  const perPageLabel = useMemo(() => `${perPage} per page`, [perPage])

  return (
    <Stack spacing={4}>
      <Paper
        elevation={6}
        sx={{
          px: { xs: 3, sm: 4 },
          py: { xs: 3, sm: 4 },
          borderRadius: 4,
          background: (theme) =>
            `linear-gradient(160deg, rgba(139,92,246,0.16), transparent), ${theme.palette.background.paper}`,
        }}
      >
        <Stack spacing={3}>
          <Stack spacing={1}>
            <Typography variant="h4" component="h1" fontWeight={700}>
              Discover Your Next Favorite Anime
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Search across the entire Jikan database with instant results, smart pagination, and
              detailed insights for every series.
            </Typography>
          </Stack>
          <SearchInput
            value={inputValue}
            onChange={setInputValue}
            onClear={() => setInputValue('')}
          />
          <Divider light />
          <Typography variant="caption" color="text.secondary">
            {perPageLabel}
          </Typography>
        </Stack>
      </Paper>

      {error && status === 'failed' ? (
        <Alert severity="error" variant="filled">
          {error}
        </Alert>
      ) : null}

      {showSkeleton ? (
        <AnimeGridSkeleton items={perPage} />
      ) : null}

      {status === 'loading' && results.length > 0 ? (
        <LinearProgress
          color="secondary"
          sx={{ borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.05)', height: 6 }}
        />
      ) : null}

      {showResults ? (
        <Fade in>
          <Stack spacing={3}>
            <SearchSummary query={query} totalCount={totalCount} />
            <Grid2 container spacing={3}>
              {results.map((anime) => (
                <Grid2 key={anime.mal_id} xs={12} sm={6} md={4} lg={3}>
                  <AnimeCard anime={anime} />
                </Grid2>
              ))}
            </Grid2>
          </Stack>
        </Fade>
      ) : null}

      {showEmptyState ? (
        <EmptyState
          title="No anime found for your search"
          subtitle="Try refining the title spelling, use broader keywords, or explore trending series by leaving the search blank."
          actionLabel="Clear search"
          onAction={() => setInputValue('')}
        />
      ) : null}

      {!query.trim() && !results.length && status === 'idle' ? (
        <EmptyState
          title="Ready when you are"
          subtitle="Start typing to explore anime instantly. You'll see the latest results appear in real-time with smart pagination."
        />
      ) : null}

      {totalPages > 1 && query.trim() ? (
        <Box display="flex" justifyContent="center">
          <Pagination
            page={page}
            count={totalPages}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
            size="large"
            siblingCount={1}
            boundaryCount={1}
            disabled={status === 'loading'}
          />
        </Box>
      ) : null}
    </Stack>
  )
}
