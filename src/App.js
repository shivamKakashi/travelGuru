import React, { useState, useEffect } from "react";
import { CssBaseline, Grid } from "@material-ui/core";
import { ThemeProvider, makeStyles } from "@material-ui/core/styles";

import { getPlacesData, getPlaceDetails, DETAIL_TYPES } from "./api";
import { PROFILES, DEFAULT_PROFILE } from "./theme";

import Header from "./components/header/Header";
import Home from "./components/home/Home";
import Lists from "./components/lists/Lists";
import Map from "./components/map/Map";

// Each place's address/coordinates costs one extra API call (the free RapidAPI
// plan allows 500 requests a month), so only the top places get details.
const DETAILS_LIMIT = 10;
// Wait for the map to stop moving before searching.
const SEARCH_DELAY_MS = 800;
const PROFILE_KEY = "colorProfile";
// Used when the browser can't or won't share the visitor's location (New Delhi).
const FALLBACK_COORDS = { lat: 28.6139, lng: 77.209 };
const GEO_TIMEOUT_MS = 6000;

const loadProfile = () => {
  try {
    const saved = localStorage.getItem(PROFILE_KEY);
    return PROFILES[saved] ? saved : DEFAULT_PROFILE;
  } catch (e) {
    return DEFAULT_PROFILE;
  }
};

// Hash routes (#/ and #/explore) work on GitHub Pages without server rewrites.
const readRoute = () => (window.location.hash.replace(/^#/, "") === "/explore" ? "explore" : "home");

const useHashRoute = () => {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const onChange = () => setRoute(readRoute());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  const navigate = (page) => {
    window.location.hash = page === "explore" ? "/explore" : "/";
    window.scrollTo(0, 0);
  };
  return [route, navigate];
};

const useStyles = makeStyles((theme) => ({
  explore: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    [theme.breakpoints.down("sm")]: { height: "auto" },
  },
  main: {
    flex: 1,
    minHeight: 0,
    margin: 0,
    width: "100%",
  },
  column: {
    height: "100%",
    [theme.breakpoints.down("sm")]: { height: "auto" },
  },
}));

const Explorer = ({ coordinates, setCoordinates, type, setType, mapOptions }) => {
  const classes = useStyles();
  const [places, setPlaces] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [bounds, setBounds] = useState(null);
  const [rating, setRating] = useState(0);

  // Start from the visitor's location unless a city was already chosen.
  // If location is blocked, denied or slow, fall back to a default city so the
  // map and list never sit empty waiting for a permission answer.
  useEffect(() => {
    if (coordinates) return;
    if (!navigator.geolocation) {
      setCoordinates(FALLBACK_COORDS);
      return;
    }
    let settled = false;
    const fallback = setTimeout(() => {
      if (!settled) setCoordinates((c) => c || FALLBACK_COORDS);
    }, GEO_TIMEOUT_MS);
    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        settled = true;
        clearTimeout(fallback);
        setCoordinates({ lat: latitude, lng: longitude });
      },
      () => {
        settled = true;
        clearTimeout(fallback);
        setCoordinates((c) => c || FALLBACK_COORDS);
      },
      { timeout: GEO_TIMEOUT_MS, maximumAge: 10 * 60 * 1000 }
    );
    return () => clearTimeout(fallback);
    // Only on first open of the map.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!bounds) return;
    let cancelled = false;
    setIsLoading(true);

    const timer = setTimeout(async () => {
      const data = await getPlacesData(type, bounds.sw, bounds.ne);
      if (cancelled) return;

      const wantsDetails = DETAIL_TYPES.includes(type);
      const list = data
        .filter((place) => place.name && place.num_reviews > 0)
        .map((place, i) => ({ ...place, detailsLoading: wantsDetails && i < DETAILS_LIMIT }));
      setPlaces(list);
      setSelectedId(null);
      setIsLoading(false);

      if (!wantsDetails) return;
      // One at a time, so a stale search stops spending quota once cancelled.
      for (const place of list.slice(0, DETAILS_LIMIT)) {
        const details = await getPlaceDetails(type, place.location_id);
        if (cancelled) return;
        setPlaces((current) =>
          current.map((p) =>
            p.location_id === place.location_id ? { ...p, ...details, detailsLoading: false } : p
          )
        );
      }
    }, SEARCH_DELAY_MS);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [type, bounds]);

  const filteredPlaces = places.filter((place) => rating === 0 || Number(place.rating) > rating);

  return (
    <Grid container className={classes.main}>
      <Grid item xs={12} md={4} className={classes.column}>
        <Lists
          places={filteredPlaces}
          isLoading={isLoading}
          selectedId={selectedId}
          type={type}
          setType={setType}
          rating={rating}
          setRating={setRating}
        />
      </Grid>
      <Grid item xs={12} md={8} className={classes.column}>
        <Map
          setCoordinates={setCoordinates}
          setBounds={setBounds}
          coordinates={coordinates}
          places={filteredPlaces}
          isLoading={isLoading}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          mapOptions={mapOptions}
        />
      </Grid>
    </Grid>
  );
};

const App = () => {
  const classes = useStyles();
  const [profileId, setProfileId] = useState(loadProfile);
  const [route, navigate] = useHashRoute();
  const [coordinates, setCoordinates] = useState(null);
  const [type, setType] = useState("restaurants");

  useEffect(() => {
    try { localStorage.setItem(PROFILE_KEY, profileId); } catch (e) { /* storage unavailable */ }
  }, [profileId]);

  // Open the map, optionally at a place and for a category.
  const openExplore = ({ coords, type: nextType } = {}) => {
    if (coords) setCoordinates(coords);
    if (nextType) setType(nextType);
    navigate("explore");
  };

  const header = (
    <Header
      page={route}
      onHome={() => navigate("home")}
      onExplore={openExplore}
      onCitySelect={({ lat, lng }) => setCoordinates({ lat, lng })}
      profileId={profileId}
      setProfileId={setProfileId}
    />
  );

  return (
    <ThemeProvider theme={PROFILES[profileId].theme}>
      <CssBaseline />
      {route === "explore" ? (
        <div className={classes.explore}>
          {header}
          <Explorer
            coordinates={coordinates}
            setCoordinates={setCoordinates}
            type={type}
            setType={setType}
            mapOptions={PROFILES[profileId].mapOptions}
          />
        </div>
      ) : (
        <>
          {header}
          <Home onExplore={openExplore} />
        </>
      )}
    </ThemeProvider>
  );
};

export default App;
