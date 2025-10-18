import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import GitHubIcon from '@mui/icons-material/GitHub'
import { Link as RouterLink, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { AnimeDetailPage } from './pages/AnimeDetailPage'
import { SearchPage } from './pages/SearchPage'

const App = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route path="/" element={<SearchPage />} />
      <Route path="/anime/:id" element={<AnimeDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
)

const AppLayout = () => (
  <Stack
    sx={{
      minHeight: '100vh',
      background: (theme) =>
        `radial-gradient(circle at top, rgba(34,211,238,0.12), transparent 60%), ${theme.palette.background.default}`,
    }}
  >
    <AppBar position="sticky" color="transparent" elevation={0}>
      <Toolbar
        sx={{
          backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(15, 23, 42, 0.72)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          color="inherit"
          sx={{ textDecoration: 'none', fontWeight: 700, flexGrow: 1 }}
        >
          YoPrint Anime Explorer
        </Typography>
        <Tooltip title="View YoPrint on GitHub">
          <IconButton
            component="a"
            href="https://github.com/yoprint"
            target="_blank"
            rel="noreferrer"
            color="inherit"
          >
            <GitHubIcon />
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>

    <Container component="main" maxWidth="xl" sx={{ flexGrow: 1, py: { xs: 4, md: 6 } }}>
      <Outlet />
    </Container>

    <Box component="footer" sx={{ py: 3, textAlign: 'center', color: 'text.secondary' }}>
      <Typography variant="caption">
        Built with care for the YoPrint React coding project challenge.
      </Typography>
    </Box>
  </Stack>
)

export default App
