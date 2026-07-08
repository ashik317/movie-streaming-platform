/**
 * Central MUI theme with light/dark mode support.
 * Wire this into a ThemeProvider once the Settings module is built.
 */
export const getTheme = (mode = "light") => ({
  palette: {
    mode,
    primary: { main: "#e50914" },
    secondary: { main: "#221f1f" },
  },
  typography: {
    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
  },
});
