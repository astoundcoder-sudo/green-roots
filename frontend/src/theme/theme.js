import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2E7D32',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#43A047',
      contrastText: '#ffffff',
    },
    background: {
      default: '#F8FBF8',
      paper: '#ffffff',
    },
    text: {
      primary: '#1B1B1B',
      secondary: '#6B7280',
    },
    success: {
      main: '#2E7D32',
    },
    warning: {
      main: '#F59E0B',
    },
    error: {
      main: '#E53935',
    },
  },
  typography: {
    fontFamily: ['Poppins', 'sans-serif'].join(','),
    h1: {
      fontWeight: 700,
      fontSize: '3.25rem',
      lineHeight: 1.05,
      letterSpacing: '-0.04em',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2.25rem',
      lineHeight: 1.1,
      letterSpacing: '-0.03em',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.875rem',
      lineHeight: 1.2,
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.3,
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4,
    },
    body1: {
      fontWeight: 400,
      fontSize: '1rem',
      lineHeight: 1.75,
    },
    body2: {
      fontWeight: 400,
      fontSize: '0.95rem',
      lineHeight: 1.65,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0 16px 40px rgba(46, 125, 50, 0.08)',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 18,
        },
      },
    },
  },
})

export default theme
