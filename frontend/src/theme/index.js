import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary:    { main: '#6366f1', light: '#818cf8', dark: '#4f46e5', contrastText: '#fff' },
    secondary:  { main: '#ec4899', light: '#f472b6', dark: '#db2777' },
    success:    { main: '#10b981', light: '#34d399', dark: '#059669' },
    warning:    { main: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
    error:      { main: '#ef4444', light: '#f87171', dark: '#dc2626' },
    info:       { main: '#3b82f6' },
    background: { default: '#f8fafc', paper: '#ffffff' },
    text:       { primary: '#0f172a', secondary: '#64748b' },
    divider:    '#e2e8f0',
  },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
    h4:     { fontWeight: 800 },
    h5:     { fontWeight: 700 },
    h6:     { fontWeight: 700 },
    button: { fontWeight: 600, textTransform: 'none', letterSpacing: 0.2 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarWidth: 'thin',
          '&::-webkit-scrollbar':       { width: 6 },
          '&::-webkit-scrollbar-track': { background: '#f1f5f9' },
          '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 3 },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '8px 20px',
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        contained: {
          '&:hover': { transform: 'translateY(-1px)', transition: 'transform 0.15s ease' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: '1px solid #e2e8f0',
          boxShadow: '0 1px 3px rgba(15,23,42,0.06)',
          transition: 'box-shadow 0.2s ease, transform 0.2s ease',
          '&:hover': {
            boxShadow: '0 8px 25px rgba(99,102,241,0.12)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#6366f1' },
          },
        },
      },
    },
    MuiChip:   { styleOverrides: { root: { borderRadius: 8, fontWeight: 600 } } },
    MuiDialog: { styleOverrides: { paper: { borderRadius: 20 } } },
    MuiAppBar: {
      styleOverrides: {
        root: { boxShadow: '0 1px 0 #e2e8f0', backgroundImage: 'none' },
      },
    },
  },
})

export default theme
