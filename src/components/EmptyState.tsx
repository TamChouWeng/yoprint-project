import { Box, Button, Stack, Typography } from '@mui/material'

interface EmptyStateProps {
  title: string
  subtitle?: string
  actionLabel?: string
  onAction?: () => void
}

export const EmptyState = ({ title, subtitle, actionLabel, onAction }: EmptyStateProps) => (
  <Box
    sx={{
      borderRadius: 4,
      border: '1px dashed',
      borderColor: 'divider',
      px: 4,
      py: 8,
      textAlign: 'center',
      background: (theme) =>
        `linear-gradient(145deg, ${theme.palette.background.paper}, ${theme.palette.background.default})`,
    }}
  >
    <Stack spacing={2} alignItems="center">
      <Typography variant="h6" component="h3" fontWeight={600}>
        {title}
      </Typography>
      {subtitle ? (
        <Typography variant="body2" color="text.secondary" maxWidth={440}>
          {subtitle}
        </Typography>
      ) : null}
      {actionLabel && onAction ? (
        <Button variant="contained" color="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </Stack>
  </Box>
)
