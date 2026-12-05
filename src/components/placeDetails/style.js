import { makeStyles } from "@material-ui/core";

export default makeStyles((theme) => ({
  card: {
    flexShrink: 0,
    overflow: "hidden",
    border: "2px solid transparent",
    transition: "box-shadow 200ms ease, border-color 200ms ease, transform 200ms ease",
    "&:hover": { transform: "translateY(-2px)" },
  },
  selected: {
    borderColor: theme.palette.secondary.main,
  },
  media: {
    height: 180,
  },
  status: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
    fontWeight: 600,
  },
  price: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    fontWeight: 600,
  },
  content: {
    paddingBottom: theme.spacing(1),
  },
  name: {
    lineHeight: 1.25,
  },
  ratingRow: {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),
    margin: theme.spacing(0.5, 0, 1),
  },
  rating: {
    color: theme.palette.secondary.main,
  },
  iconLine: {
    display: "flex",
    alignItems: "flex-start",
    gap: theme.spacing(0.75),
    marginTop: theme.spacing(0.75),
  },
  lineIcon: {
    color: theme.palette.text.secondary,
    marginTop: 1,
    flexShrink: 0,
  },
  tags: {
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing(0.75),
    marginTop: theme.spacing(1.5),
  },
  actions: {
    padding: theme.spacing(0, 2, 2),
  },
}));
