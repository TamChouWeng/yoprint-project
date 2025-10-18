import { Chip, Stack, Typography } from '@mui/material'

interface SearchSummaryProps {
  query: string
  totalCount: number
}

export const SearchSummary = ({ query, totalCount }: SearchSummaryProps) => {
  if (!query) {
    return null
  }

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={1.5}
      alignItems={{ xs: 'flex-start', sm: 'center' }}
    >
      <Typography variant="subtitle1" fontWeight={600}>
        Showing results for
        <Typography component="span" color="primary" sx={{ ml: 1 }}>
          {query}
        </Typography>
      </Typography>
      <Chip
        label={`${totalCount.toLocaleString()} anime`}
        variant="filled"
        color="secondary"
        size="small"
      />
    </Stack>
  )
}
