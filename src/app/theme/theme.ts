import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1679a8", light: "#e4f4fb", dark: "#105b80", contrastText: "#ffffff" },
    secondary: { main: "#506779" },
    background: { default: "#f4f8fc", paper: "#ffffff" },
    text: { primary: "#173042", secondary: "#657b8a" },
    divider: "#e3ebf1",
    success: { main: "#18866b" },
    warning: { main: "#b77812" },
    error: { main: "#bd4d54" },
    info: { main: "#247fa5" },
  },
  typography: {
    fontFamily: 'Inter, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: { fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.035em" },
    h2: { fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.025em" },
    h3: { fontSize: "1.125rem", fontWeight: 650 },
    button: { textTransform: "none", fontWeight: 650 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { minWidth: 320, minHeight: "100vh" },
        "*:focus-visible": { outline: "3px solid #74c5e7", outlineOffset: 2 },
        "::selection": { backgroundColor: "#cdeefa" },
      },
    },
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { borderRadius: 10, minHeight: 40 } } },
    MuiCard: { styleOverrides: { root: { border: "1px solid #e3ebf1", boxShadow: "0 8px 26px rgba(28, 66, 92, 0.045)" } } },
    MuiPaper: { styleOverrides: { rounded: { borderRadius: 14 } } },
    MuiTextField: { defaultProps: { fullWidth: true, size: "small" } },
  },
});
