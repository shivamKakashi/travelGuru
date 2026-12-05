import React from "react";
import GoogleMapReact from "google-map-react";
import { Paper, Typography, useMediaQuery, CircularProgress } from "@material-ui/core";
import { LocationOn } from "@material-ui/icons";
import Rating from "@material-ui/lab/Rating";

import useStyles from './style'

const FALLBACK_IMAGE = `${process.env.PUBLIC_URL}/placeholder.svg`;

// google-map-react injects internal props ($hover, $geoService, ...) into each
// child. A component absorbs them instead of passing them to a DOM element.
const Marker = ({ className, onClick, children }) => (
  <div className={className} onClick={onClick}>{children}</div>
);

const Map = ({ setCoordinates, setBounds, coordinates, places, isLoading, selectedId, setSelectedId, mapOptions }) => {
  const classes = useStyles();
  const isDesktop = useMediaQuery('(min-width:600px)');

  // Only places whose details have loaded have coordinates.
  const mappable = places.filter((place) => place.latitude != null && place.longitude != null);

  return (
    <div className={classes.mapContainer}>
      {isLoading && (
        <Paper elevation={4} className={classes.loadingPill} role="status">
          <CircularProgress size={16} color="inherit" />
          <Typography variant="body2">Searching this area…</Typography>
        </Paper>
      )}
      <GoogleMapReact
        bootstrapURLKeys={{ key: process.env.REACT_APP_GOOGLE_MAPS_API_KEY }}
        defaultCenter={{ lat: 26.8470, lng: 80.9470 }}
        center={coordinates}
        defaultZoom={14}
        margin={[50, 50, 50, 50]}
        options={mapOptions}
        onChange={(e) => {
          setCoordinates({ lat: e.center.lat, lng: e.center.lng });
          setBounds({ ne: e.marginBounds.ne, sw: e.marginBounds.sw });
        }}
      >
        {mappable.map((place) => {
          const selected = place.location_id === selectedId;
          return (
            <Marker
              className={`${classes.markerContainer} ${selected ? classes.markerSelected : ""}`}
              lat={Number(place.latitude)}
              lng={Number(place.longitude)}
              key={place.location_id}
              onClick={() => setSelectedId(place.location_id)}
            >
              {!isDesktop ? (
                <LocationOn className={classes.pin} fontSize="large" />
              ) : (
                <Paper elevation={selected ? 8 : 3} className={`${classes.paper} ${selected ? classes.paperSelected : ""}`}>
                  <img className={classes.image} src={place.photo || FALLBACK_IMAGE} alt={place.name} />
                  <Typography className={classes.markerName} variant="caption" noWrap>
                    {place.name}
                  </Typography>
                  <Rating size="small" value={Number(place.rating)} precision={0.5} readOnly classes={{ iconFilled: classes.star }} />
                </Paper>
              )}
            </Marker>
          );
        })}
      </GoogleMapReact>
    </div>
  );
};

export default Map;
