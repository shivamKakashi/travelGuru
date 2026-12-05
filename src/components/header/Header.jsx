import React from "react";
import { Toolbar, AppBar, Typography, Box, ButtonBase, Button } from "@material-ui/core";
import ExploreIcon from "@material-ui/icons/Explore";
import MapIcon from "@material-ui/icons/Map";

import CitySearch from "../citySearch/CitySearch";
import ThemeSwitcher from "./ThemeSwitcher";
import useStyles from "./style";

// On the homepage the hero has its own search, so the header shows an
// "Open map" button instead.
function Header({ page, onHome, onExplore, onCitySelect, profileId, setProfileId }) {
  const classes = useStyles();

  return (
    <AppBar position="static" elevation={0} className={classes.appBar}>
      <Toolbar className={classes.toolbar}>
        <ButtonBase className={classes.brand} onClick={onHome} aria-label="Travel Advisor home">
          <ExploreIcon className={classes.logo} />
          <div>
            <Typography variant="h6" className={classes.brandName}>Travel Advisor</Typography>
            <Typography variant="caption" className={classes.tagline}>Explore new places</Typography>
          </div>
        </ButtonBase>

        <Box className={classes.actions}>
          {page === "explore" ? (
            <CitySearch className={classes.search} onSelect={onCitySelect} />
          ) : (
            <Button
              variant="contained"
              color="secondary"
              disableElevation
              startIcon={<MapIcon />}
              onClick={() => onExplore()}
            >
              Open map
            </Button>
          )}
          <ThemeSwitcher profileId={profileId} setProfileId={setProfileId} />
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
