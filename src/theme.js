import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary:    { main: '#38BDF8' },
    secondary:  { main: '#7C3AED' },
    background: { default: '#0F172A', paper: '#1E293B' },
    text:       { primary: '#F8FAFC', secondary: '#94A3B8' },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h1: { fontWeight: 900, letterSpacing: '-2px' },
    h2: { fontWeight: 800, letterSpacing: '-1px' },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 50,
          padding: '10px 28px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: '#1E293B',
          border: '1px solid rgba(56,189,248,0.08)',
        },
      },
    },
  },
});

export default theme;
