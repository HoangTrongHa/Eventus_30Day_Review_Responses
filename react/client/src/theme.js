import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1d4ed8"
    },
    secondary: {
      main: "#f97316"
    },
    background: {
      default: "#f6f7fb",
      paper: "#ffffff"
    }
  },
  shape: {
    borderRadius: 14
  },
  typography: {
    fontFamily: "\"Be Vietnam Pro\", \"Segoe UI\", sans-serif",
    h4: {
      fontWeight: 800,
      letterSpacing: -0.4
    },
    h6: {
      fontWeight: 800
    }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            "radial-gradient(circle at 8% 0%, #dbeafe 0%, rgba(219,234,254,0) 42%), radial-gradient(circle at 94% 6%, #ccfbf1 0%, rgba(204,251,241,0) 48%), #f6f7fb",
          minHeight: "100vh"
        },
        "#root": {
          minHeight: "100vh"
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: "none",
          fontWeight: 700
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backdropFilter: "blur(2px)"
        }
      }
    }
  }
});

export default theme;

