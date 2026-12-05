import { makeStyles, alpha } from "@material-ui/core/styles";

export default makeStyles((theme) => ({
  root: {
    overflowX: "hidden",
  },
  hero: {
    padding: theme.spacing(8, 0, 10),
    [theme.breakpoints.down("sm")]: { padding: theme.spacing(5, 0, 6) },
  },
  eyebrow: {
    fontWeight: 600,
    letterSpacing: 1.5,
    color: theme.palette.text.secondary,
  },
  heroTitle: {
    fontWeight: 700,
    lineHeight: 1.1,
    margin: theme.spacing(1, 0, 2),
    [theme.breakpoints.down("xs")]: { fontSize: "2.4rem" },
  },
  heroText: {
    fontWeight: 400,
    maxWidth: 520,
    marginBottom: theme.spacing(4),
  },
  heroSearch: {
    maxWidth: 480,
  },
  heroActions: {
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing(2),
    marginTop: theme.spacing(3),
  },
  section: {
    padding: theme.spacing(8, 0),
    [theme.breakpoints.down("sm")]: { padding: theme.spacing(5, 0) },
  },
  tinted: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    transition: "background-color 300ms ease, color 300ms ease",
  },
  sectionTitle: {
    fontWeight: 700,
    marginBottom: theme.spacing(4),
  },
  categoryCard: {
    height: "100%",
    border: `1px solid ${alpha(theme.palette.text.primary, 0.08)}`,
    transition: "transform 200ms ease, box-shadow 200ms ease",
    "&:hover": { transform: "translateY(-4px)", boxShadow: "0 16px 32px rgba(0,0,0,0.12)" },
  },
  categoryAction: {
    height: "100%",
    padding: theme.spacing(3),
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    gap: theme.spacing(1),
  },
  categoryIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    display: "grid",
    placeItems: "center",
    marginBottom: theme.spacing(1),
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.secondary.contrastText,
  },
  categoryLink: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    marginTop: "auto",
    paddingTop: theme.spacing(1),
    fontWeight: 600,
  },
  cityCard: {
    backgroundColor: alpha(theme.palette.primary.contrastText, 0.1),
    color: "inherit",
    border: `1px solid ${alpha(theme.palette.primary.contrastText, 0.18)}`,
    transition: "background-color 200ms ease",
    "&:hover": { backgroundColor: alpha(theme.palette.primary.contrastText, 0.18) },
  },
  cityAction: {
    padding: theme.spacing(2.5),
  },
  cityIndex: {
    fontWeight: 700,
    color: theme.palette.secondary.main,
  },
  cityName: {
    lineHeight: 1.2,
  },
  cityState: {
    opacity: 0.75,
  },
  step: {
    position: "relative",
    padding: theme.spacing(3),
    borderRadius: 16,
    height: "100%",
    backgroundColor: theme.palette.background.paper,
  },
  stepNumber: {
    position: "absolute",
    top: theme.spacing(2),
    right: theme.spacing(2.5),
    fontSize: 40,
    fontWeight: 700,
    lineHeight: 1,
    color: alpha(theme.palette.text.primary, 0.1),
  },
  stepIcon: {
    fontSize: 32,
    color: theme.palette.primary.main,
    marginBottom: theme.spacing(1),
  },
  cta: {
    marginTop: theme.spacing(6),
    padding: theme.spacing(4),
    borderRadius: 20,
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.spacing(2),
    border: `2px dashed ${alpha(theme.palette.text.primary, 0.15)}`,
  },
  footer: {
    padding: theme.spacing(3, 0),
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
  },
  footerInner: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: theme.spacing(1),
  },
  footerNote: {
    opacity: 0.8,
  },
}));
