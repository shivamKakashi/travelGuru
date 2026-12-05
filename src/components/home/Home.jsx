import React, { useState } from "react";
import { Container, Grid, Typography, Button, Card, CardActionArea, Box, CircularProgress } from "@material-ui/core";
import MyLocationIcon from "@material-ui/icons/MyLocation";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";
import RestaurantIcon from "@material-ui/icons/Restaurant";
import HotelIcon from "@material-ui/icons/Hotel";
import LocalActivityIcon from "@material-ui/icons/LocalActivity";
import SearchIcon from "@material-ui/icons/Search";
import ZoomOutMapIcon from "@material-ui/icons/ZoomOutMap";
import TouchAppIcon from "@material-ui/icons/TouchApp";

import cities from "../header/in.json";
import CitySearch from "../citySearch/CitySearch";
import HeroArt from "./HeroArt";
import useStyles from "./style";

const CATEGORIES = [
  { type: "restaurants", label: "Restaurants", Icon: RestaurantIcon, text: "Top-rated places to eat, with cuisine, price and opening status." },
  { type: "hotels", label: "Hotels", Icon: HotelIcon, text: "Well-reviewed stays, ranked by what travellers say." },
  { type: "attractions", label: "Attractions", Icon: LocalActivityIcon, text: "Landmarks, walks and things to do nearby." },
];

const STEPS = [
  { Icon: SearchIcon, title: "Pick a city", text: "Search any of 400+ Indian cities, or start from where you are." },
  { Icon: ZoomOutMapIcon, title: "Move the map", text: "The list follows the map, so pan or zoom to explore a neighbourhood." },
  { Icon: TouchAppIcon, title: "Choose a place", text: "Compare ratings and addresses, then open it on TripAdvisor." },
];

const POPULAR = [...cities]
  .sort((a, b) => Number(b.population) - Number(a.population))
  .slice(0, 8)
  .map((c) => ({ city: c.city, state: c.admin_name, lat: Number(c.lat), lng: Number(c.lng) }));

const Home = ({ onExplore }) => {
  const classes = useStyles();
  const [locating, setLocating] = useState(false);

  const locateMe = () => {
    if (!navigator.geolocation) return onExplore();
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        onExplore({ coords: { lat: coords.latitude, lng: coords.longitude } });
      },
      // Permission denied or unavailable: open the map at its default spot.
      () => {
        setLocating(false);
        onExplore();
      },
      { timeout: 10000 }
    );
  };

  return (
    <main className={classes.root}>
      {/* Hero */}
      <section className={classes.hero}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="overline" className={classes.eyebrow}>Restaurants · Hotels · Attractions</Typography>
              <Typography variant="h2" component="h1" className={classes.heroTitle}>
                Find the best places around you
              </Typography>
              <Typography variant="h6" component="p" color="textSecondary" className={classes.heroText}>
                Search a city, move the map and see top-rated places to eat, stay and explore, with real
                ratings and reviews from TripAdvisor.
              </Typography>
              <CitySearch
                size="large"
                placeholder="Where are you going?"
                className={classes.heroSearch}
                onSelect={(city) => onExplore({ coords: { lat: city.lat, lng: city.lng } })}
              />
              <Box className={classes.heroActions}>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  disableElevation
                  startIcon={locating ? <CircularProgress size={18} color="inherit" /> : <MyLocationIcon />}
                  onClick={locateMe}
                  disabled={locating}
                >
                  {locating ? "Finding you…" : "Use my location"}
                </Button>
                <Button size="large" endIcon={<ArrowForwardIcon />} onClick={() => onExplore()}>
                  Browse the map
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <HeroArt />
            </Grid>
          </Grid>
        </Container>
      </section>

      {/* Categories */}
      <section className={classes.section}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" className={classes.sectionTitle}>What are you looking for?</Typography>
          <Grid container spacing={3}>
            {CATEGORIES.map(({ type, label, Icon, text }) => (
              <Grid item xs={12} sm={4} key={type}>
                <Card elevation={0} className={classes.categoryCard}>
                  <CardActionArea className={classes.categoryAction} onClick={() => onExplore({ type })}>
                    <span className={classes.categoryIcon}><Icon /></span>
                    <Typography variant="h6">{label}</Typography>
                    <Typography variant="body2" color="textSecondary">{text}</Typography>
                    <Typography variant="body2" className={classes.categoryLink}>
                      Explore {label.toLowerCase()} <ArrowForwardIcon fontSize="small" />
                    </Typography>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </section>

      {/* Popular destinations */}
      <section className={`${classes.section} ${classes.tinted}`}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" className={classes.sectionTitle}>Popular destinations</Typography>
          <Grid container spacing={2}>
            {POPULAR.map((c, i) => (
              <Grid item xs={6} sm={3} key={c.city}>
                <Card elevation={0} className={classes.cityCard}>
                  <CardActionArea
                    className={classes.cityAction}
                    onClick={() => onExplore({ coords: { lat: c.lat, lng: c.lng } })}
                  >
                    <Typography variant="caption" className={classes.cityIndex}>{String(i + 1).padStart(2, "0")}</Typography>
                    <Typography variant="h6" className={classes.cityName}>{c.city}</Typography>
                    <Typography variant="body2" className={classes.cityState}>{c.state}</Typography>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </section>

      {/* How it works */}
      <section className={classes.section}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" className={classes.sectionTitle}>How it works</Typography>
          <Grid container spacing={4}>
            {STEPS.map(({ Icon, title, text }, i) => (
              <Grid item xs={12} sm={4} key={title}>
                <Box className={classes.step}>
                  <span className={classes.stepNumber}>{i + 1}</span>
                  <Icon className={classes.stepIcon} />
                  <Typography variant="h6">{title}</Typography>
                  <Typography variant="body2" color="textSecondary">{text}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box className={classes.cta}>
            <Typography variant="h5" component="p">Ready to explore?</Typography>
            <Button variant="contained" color="secondary" size="large" disableElevation endIcon={<ArrowForwardIcon />} onClick={() => onExplore()}>
              Open the map
            </Button>
          </Box>
        </Container>
      </section>

      <footer className={classes.footer}>
        <Container maxWidth="lg" className={classes.footerInner}>
          <Typography variant="body2">© {new Date().getFullYear()} Travel Advisor</Typography>
          <Typography variant="body2" className={classes.footerNote}>
            Place data from TripAdvisor via RapidAPI · Maps by Google
          </Typography>
        </Container>
      </footer>
    </main>
  );
};

export default Home;
