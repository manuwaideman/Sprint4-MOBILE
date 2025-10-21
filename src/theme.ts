export const theme = {
  colors: {
    primary: "#F2B705",
    primaryDark: "#D9A404",
    bg: "#FFFFFF",
    bgDark: "#121212",
    card: "#F8F8F8",
    text: "#1E1E1E",
    subtext: "#7A7A7A",
    success: "#4CAF50",
    danger: "#E53935",
    border: "#E0E0E0",
    placeholder: "#BDBDBD",
  },

  space: (n: number) => 8 * n,

  // objeto de referência
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },

  fonts: {
    regular: "System",
    medium: "System",
    bold: "System",
    sizes: { xs: 12, sm: 14, md: 16, lg: 20, xl: 28, title: 34 },
  },

  radii: { xs: 4, sm: 8, md: 12, lg: 20, xl: 28, pill: 50 },
  get radius() { return this.radii; },

  shadows: {
    light:  { shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
    medium: { shadowColor: "#000", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 3 },
    heavy:  { shadowColor: "#000", shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 6, elevation: 6 },
  },
};
