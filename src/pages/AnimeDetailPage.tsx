import { useEffect } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Grid2 from '@mui/material/Unstable_Grid2'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import PlayCircleIcon from '@mui/icons-material/PlayCircle'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { cancelActiveDetailRequest, fetchAnimeDetail, resetDetail, selectDetailState } from '../features/detail/detailSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'

export const AnimeDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const animeId = Number(id)

  const dispatch = useAppDispatch()
  const { anime, status, error } = useAppSelector(selectDetailState)

  useEffect(() => {
    if (!Number.isFinite(animeId)) {
      return
    }

    void dispatch(fetchAnimeDetail(animeId))

    return () => {
      cancelActiveDetailRequest()
      dispatch(resetDetail())
    }
  }, [dispatch, animeId])

  if (!Number.isFinite(animeId)) {
    return (
      <Alert severity="error" variant="filled">
        Invalid anime identifier provided.
      </Alert>
    )
  }

  if (status === 'failed' && error) {
    return (
      <Alert severity="error" variant="filled">
        {error}
      </Alert>
    )
  }

  const showSkeleton = status === 'loading' && !anime

  const genres = anime?.genres ?? []
  const themes = anime?.themes ?? []
  const studios = anime?.studios ?? []

  return (
    <Stack spacing={4}>
      <Breadcrumbs aria-label="breadcrumb">
        <Button component={RouterLink} to="/" variant="text" color="secondary" size="small">
          Back to search
        </Button>
      </Breadcrumbs>

      {showSkeleton ? (
        <Paper
          elevation={6}
          sx={{
            borderRadius: 4,
            p: { xs: 3, md: 4 },
            background: (theme) =>
              `linear-gradient(160deg, rgba(34,211,238,0.16), transparent), ${theme.palette.background.paper}`,
          }}
        >
          <Grid2 container spacing={4}>
            <Grid2 xs={12} md={4}>
              <Skeleton variant="rectangular" height={360} />
            </Grid2>
            <Grid2 xs={12} md={8}>
              <Stack spacing={2}>
                <Skeleton variant="text" width="70%" height={56} />
                <Skeleton variant="text" width="90%" />
                <Skeleton variant="text" width="95%" />
                <Skeleton variant="rounded" width="60%" height={32} />
                <Skeleton variant="rounded" width="80%" height={32} />
              </Stack>
            </Grid2>
          </Grid2>
        </Paper>
      ) : null}

      {anime ? (
        <Paper
          elevation={8}
          sx={{
            borderRadius: 4,
            overflow: 'hidden',
            background: 'linear-gradient(180deg, rgba(15,23,42,0.92), rgba(17,24,39,0.96))',
          }}
        >
          <Grid2 container spacing={0}>
            <Grid2
              xs={12}
              md={4}
              sx={{
                background: 'linear-gradient(200deg, rgba(139,92,246,0.18), rgba(34,211,238,0.12))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 3, md: 4 },
              }}
            >
              <Box
                component="img"
                src={
                  anime.images.jpg?.large_image_url ??
                  anime.images.webp?.large_image_url ??
                  anime.images.jpg?.image_url
                }
                alt={anime.title}
                sx={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: 3,
                  boxShadow: 6,
                }}
              />
            </Grid2>
            <Grid2 xs={12} md={8}>
              <Stack spacing={3} sx={{ p: { xs: 3, md: 4 } }}>
                <Stack spacing={1}>
                  <Typography variant="h3" component="h1" fontWeight={700}>
                    {anime.title}
                  </Typography>
                  <Typography variant="subtitle1" color="text.secondary">
                    {anime.title_english ?? anime.title_japanese ?? ''}
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {anime.score ? (
                    <Chip label={`Score ${anime.score.toFixed(1)}`} color="primary" />
                  ) : null}
                  {anime.rank ? <Chip label={`Rank #${anime.rank}`} color="secondary" /> : null}
                  {anime.season && anime.year ? (
                    <Chip label={`${anime.season} ${anime.year}`} variant="outlined" />
                  ) : null}
                  {anime.rating ? <Chip label={anime.rating} variant="outlined" /> : null}
                  {anime.episodes ? <Chip label={`${anime.episodes} episodes`} variant="outlined" /> : null}
                </Stack>

                {anime.synopsis ? (
                  <Typography variant="body1" color="text.secondary">
                    {anime.synopsis}
                  </Typography>
                ) : null}

                <Divider flexItem />

                <Stack spacing={2}>
                  <Typography variant="h6">Overview</Typography>
                  <Grid2 container spacing={2}>
                    <Grid2 xs={12} sm={6}>
                      <InfoRow label="Status" value={anime.status ?? 'Unknown'} />
                    </Grid2>
                    <Grid2 xs={12} sm={6}>
                      <InfoRow label="Duration" value={anime.duration ?? 'Unknown'} />
                    </Grid2>
                    <Grid2 xs={12} sm={6}>
                      <InfoRow
                        label="Studios"
                        value={studios.length ? studios.map((s) => s.name).join(', ') : 'TBD'}
                      />
                    </Grid2>
                    <Grid2 xs={12} sm={6}>
                      <InfoRow
                        label="Broadcast"
                        value={
                          anime.broadcast?.day && anime.broadcast?.time
                            ? `${anime.broadcast.day} at ${anime.broadcast.time}`
                            : 'Not scheduled'
                        }
                      />
                    </Grid2>
                  </Grid2>
                </Stack>

                {genres.length ? (
                  <Stack spacing={1}>
                    <Typography variant="h6">Genres</Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      {genres.map((genre) => (
                        <Chip key={genre.mal_id} label={genre.name} variant="outlined" />
                      ))}
                    </Stack>
                  </Stack>
                ) : null}

                {themes.length ? (
                  <Stack spacing={1}>
                    <Typography variant="h6">Themes</Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      {themes.map((theme) => (
                        <Chip key={theme.mal_id} label={theme.name} variant="outlined" color="secondary" />
                      ))}
                    </Stack>
                  </Stack>
                ) : null}

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button
                    variant="contained"
                    color="primary"
                    endIcon={<OpenInNewIcon />}
                    component="a"
                    href={anime.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on MyAnimeList
                  </Button>
                  {anime.trailer?.url ? (
                    <Button
                      variant="outlined"
                      color="secondary"
                      endIcon={<PlayCircleIcon />}
                      component="a"
                      href={anime.trailer.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Watch Trailer
                    </Button>
                  ) : null}
                </Stack>
              </Stack>
            </Grid2>
          </Grid2>
        </Paper>
      ) : null}
    </Stack>
  )
}

interface InfoRowProps {
  label: string
  value: string
}

const InfoRow = ({ label, value }: InfoRowProps) => (
  <Stack spacing={0.5}>
    <Typography variant="overline" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="body1">{value}</Typography>
  </Stack>
)
