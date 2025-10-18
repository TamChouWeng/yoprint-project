import SearchIcon from '@mui/icons-material/Search'
import ClearIcon from '@mui/icons-material/Clear'
import { IconButton, InputAdornment, TextField } from '@mui/material'

interface SearchInputProps {
  value: string
  placeholder?: string
  onChange: (value: string) => void
  onClear?: () => void
}

export const SearchInput = ({ value, onChange, onClear, placeholder }: SearchInputProps) => (
  <TextField
    value={value}
    onChange={(event) => onChange(event.target.value)}
    fullWidth
    variant="outlined"
    placeholder={placeholder ?? 'Search anime by title, genre, or keyword'}
    autoComplete="off"
    InputProps={{
      startAdornment: (
        <InputAdornment position="start">
          <SearchIcon color="primary" />
        </InputAdornment>
      ),
      endAdornment: value ? (
        <InputAdornment position="end">
          <IconButton
            aria-label="Clear search"
            onClick={onClear}
            edge="end"
            size="small"
            color="inherit"
          >
            <ClearIcon fontSize="small" />
          </IconButton>
        </InputAdornment>
      ) : undefined,
      sx: {
        borderRadius: 3,
        backgroundColor: 'background.paper',
      },
    }}
  />
)
