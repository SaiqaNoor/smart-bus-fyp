import { createTheme } from '@mui/material/styles';

/** Project greens */
export const brand = {
  dark: '#045C4A',
  main: '#06624B',
  light: '#6EC083',
} as const;

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: brand.main,
      dark: brand.dark,
      light: brand.light,
      contrastText: '#ffffff',
    },
    secondary: {
      main: brand.light,
      dark: brand.main,
      contrastText: '#06231b',
    },
    success: { main: brand.light },
    background: {
      default: '#F3F8F5',
      paper: '#ffffff',
    },
    text: {
      primary: '#10221C',
      secondary: '#4B635A',
    },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { WebkitTapHighlightColor: 'transparent' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 12, paddingBlock: 10 },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        colorPrimary: {
          backgroundImage: `linear-gradient(135deg, ${brand.dark}, ${brand.main})`,
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { border: '1px solid #E0ECE6' },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: { '&.Mui-selected': { color: brand.main } },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', fullWidth: true },
    },
  },
});
