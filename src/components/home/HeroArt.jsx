import React from "react";
import { Paper, Typography } from "@material-ui/core";
import { makeStyles, useTheme, alpha } from "@material-ui/core/styles";
import StarIcon from "@material-ui/icons/Star";
import RestaurantIcon from "@material-ui/icons/Restaurant";
import HotelIcon from "@material-ui/icons/Hotel";
import LocalActivityIcon from "@material-ui/icons/LocalActivity";

const useStyles = makeStyles((theme) => ({
  wrap: {
    position: "relative",
    width: "100%",
    maxWidth: 520,
    margin: "0 auto",
  },
  svg: {
    display: "block",
    width: "100%",
    height: "auto",
    borderRadius: 28,
    boxShadow: "0 24px 60px rgba(0,0,0,0.18)",
  },
  card: {
    position: "absolute",
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),
    padding: theme.spacing(1, 1.5),
    borderRadius: 14,
    animation: "$float 6s ease-in-out infinite",
    "@media (prefers-reduced-motion: reduce)": { animation: "none" },
  },
  icon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    display: "grid",
    placeItems: "center",
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.secondary.contrastText,
  },
  rating: {
    display: "flex",
    alignItems: "center",
    gap: 2,
    color: theme.palette.text.secondary,
  },
  star: {
    fontSize: 14,
    color: theme.palette.secondary.main,
  },
  "@keyframes float": {
    "0%, 100%": { transform: "translateY(0)" },
    "50%": { transform: "translateY(-8px)" },
  },
}));

// Illustrative sample cards; these are not real places.
const SAMPLE_CARDS = [
  { Icon: RestaurantIcon, title: "Rooftop café", rating: "4.8", style: { top: "8%", left: "-6%" }, delay: "0s" },
  { Icon: HotelIcon, title: "Lakeside stay", rating: "4.7", style: { top: "44%", right: "-8%" }, delay: "1.5s" },
  { Icon: LocalActivityIcon, title: "Old city walk", rating: "4.6", style: { bottom: "6%", left: "8%" }, delay: "3s" },
];

// Decorative map drawn in the active color profile.
const HeroArt = () => {
  const classes = useStyles();
  const { palette } = useTheme();
  const land = palette.background.paper;
  const road = palette.background.default;
  const water = alpha(palette.secondary.main, 0.55);
  const pin = palette.primary.main;
  const pinAccent = palette.secondary.main;

  const Pin = ({ x, y, color }) => (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0c-13 0-23 10-23 23 0 17 23 39 23 39s23-22 23-39C23 10 13 0 0 0z" fill={color} />
      <circle cx="0" cy="23" r="8" fill={land} />
    </g>
  );

  return (
    <div className={classes.wrap} aria-hidden="true">
      <svg className={classes.svg} viewBox="0 0 520 440" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="440" fill={land} />
        <path d="M-10 300 C 90 250, 160 340, 260 300 S 430 220, 530 260 L 530 330 C 430 300, 360 380, 260 370 S 80 330, -10 370 Z" fill={water} />
        <g stroke={road} strokeWidth="18" strokeLinecap="round" fill="none">
          <path d="M40 -10 L 120 450" />
          <path d="M-10 120 L 530 80" />
          <path d="M300 -10 C 280 120, 380 200, 340 450" />
          <path d="M-10 210 C 120 190, 220 230, 530 170" />
        </g>
        <g stroke={road} strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.8">
          <path d="M180 -10 L 210 450" />
          <path d="M420 -10 L 470 450" />
          <path d="M-10 40 L 530 20" />
        </g>
        <Pin x={150} y={90} color={pin} />
        <Pin x={360} y={150} color={pinAccent} />
        <Pin x={230} y={230} color={pin} />
        <Pin x={420} y={300} color={pin} />
      </svg>

      {SAMPLE_CARDS.map(({ Icon, title, rating, style, delay }) => (
        <Paper key={title} elevation={6} className={classes.card} style={{ ...style, animationDelay: delay }}>
          <span className={classes.icon}><Icon fontSize="small" /></span>
          <div>
            <Typography variant="subtitle2">{title}</Typography>
            <Typography variant="caption" className={classes.rating}>
              <StarIcon className={classes.star} /> {rating}
            </Typography>
          </div>
        </Paper>
      ))}
    </div>
  );
};

export default HeroArt;
