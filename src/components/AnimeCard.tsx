import { Card, CardActionArea, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import type { AnimeEntity } from '../types/anime'

interface AnimeCardProps {
  anime: AnimeEntity
}

const getPosterUrl = (anime: AnimeEntity) =>
  anime.images.jpg?.large_image_url ??
  anime.images.webp?.large_image_url ??
  anime.images.jpg?.image_url ??
  anime.images.webp?.image_url ??
  ''

const truncate = (value: string | null, length = 140) => {
  if (!value) {
    return 'No synopsis available yet.'
  }

  if (value.length <= length) {
    return value
  }

  return `${value.substring(0, length).trimEnd()}...`
}

export const AnimeCard = ({ anime }: AnimeCardProps) => {
  const navigate = useNavigate()
  const posterUrl = getPosterUrl(anime)

  return (
    <Card
      elevation={3}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: (theme) =>
          `linear-gradient(135deg, ${theme.palette.background.paper}, ${theme.palette.background.default})`,
      }}
    >
      <CardActionArea
        onClick={() => navigate(`/anime/${anime.mal_id}`)}
        sx={{ flexGrow: 1, alignItems: 'stretch', display: 'flex', flexDirection: 'column' }}
      >
        <CardMedia
          component="img"
          sx={{
            aspectRatio: '3 / 4',
            objectFit: 'cover',
          }}
          image={posterUrl}
          alt={anime.title}
          loading="lazy"
        />
        <CardContent sx={{ flexGrow: 1 }}>
          <Stack spacing={1.5}>
            <Typography variant="h6" component="h3" fontWeight={600} gutterBottom={false}>
              {anime.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {truncate(anime.synopsis)}
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {anime.score ? (
                <Chip
                  label={`Score ${anime.score.toFixed(1)}`}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              ) : null}
              {typeof anime.episodes === 'number' ? (
                <Chip label={`${anime.episodes} episodes`} size="small" variant="outlined" />
              ) : null}
              {anime.rating ? (
                <Chip label={anime.rating} size="small" color="secondary" variant="outlined" />
              ) : null}
            </Stack>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}
