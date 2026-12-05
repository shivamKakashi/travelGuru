import { createTheme } from "@material-ui/core/styles";

// Each profile is built from three brand colors. Light/accent colors are used
// as fills with a contrasting text color, never as text on the background.
const PROFILE_COLORS = {
  cocoa: {
    name: "Cocoa",
    swatch: ["#3B2418", "#F2E8DA", "#8EC5FF"],
    primary: "#3B2418",
    onPrimary: "#F2E8DA",
    background: "#F2E8DA",
    paper: "#FBF7F1",
    accent: "#8EC5FF",
    onAccent: "#3B2418",
    text: "#3B2418",
    textSecondary: "#6E5647",
    map: { land: "#EADCC8", water: "#8EC5FF", road: "#FBF7F1", highway: "#DCC4A4", label: "#5A3E2E" },
  },
  sage: {
    name: "Sage",
    swatch: ["#9CAF88", "#F7F5EF", "#E8412C"],
    primary: "#9CAF88",
    onPrimary: "#1F2A17",
    background: "#F7F5EF",
    paper: "#FFFFFF",
    accent: "#E8412C",
    onAccent: "#FFFFFF",
    text: "#26301E",
    textSecondary: "#5D6852",
    map: { land: "#EEF0E6", water: "#B9CFC9", road: "#FFFFFF", highway: "#F6C2B9", label: "#3E4A34" },
  },
  graphite: {
    name: "Graphite",
    swatch: ["#2B2D31", "#D9DADC", "#FFC93C"],
    primary: "#2B2D31",
    onPrimary: "#FFFFFF",
    background: "#D9DADC",
    paper: "#F1F1F2",
    accent: "#FFC93C",
    onAccent: "#2B2D31",
    text: "#2B2D31",
    textSecondary: "#55585F",
    map: { land: "#E4E5E7", water: "#A9ADB4", road: "#F7F7F8", highway: "#FFC93C", label: "#3A3C41" },
  },
};

const mapStyles = ({ land, water, road, highway, label }) => [
  { elementType: "geometry", stylers: [{ color: land }] },
  { elementType: "labels.text.fill", stylers: [{ color: label }] },
  { elementType: "labels.text.stroke", stylers: [{ color: land }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: water }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: road }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: highway }] },
  // Hide Google's own business pins so our place markers stand out.
  { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "transit", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
];

const buildTheme = (p) =>
  createTheme({
    palette: {
      primary: { main: p.primary, contrastText: p.onPrimary },
      secondary: { main: p.accent, contrastText: p.onAccent },
      background: { default: p.background, paper: p.paper },
      text: { primary: p.text, secondary: p.textSecondary },
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      subtitle1: { fontWeight: 500 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    overrides: {
      MuiCard: { root: { borderRadius: 16 } },
      MuiPaper: { root: { transition: "background-color 300ms ease, color 300ms ease" } },
    },
  });

export const PROFILES = Object.fromEntries(
  Object.entries(PROFILE_COLORS).map(([id, colors]) => [
    id,
    {
      id,
      name: colors.name,
      swatch: colors.swatch,
      theme: buildTheme(colors),
      mapOptions: { styles: mapStyles(colors.map), clickableIcons: false },
    },
  ])
);

export const DEFAULT_PROFILE = "cocoa";
