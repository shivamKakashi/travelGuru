import React, { useEffect, useRef } from "react";
import {
  Typography,
  MenuItem,
  TextField,
  Card,
  CardContent,
  LinearProgress,
  Box,
} from "@material-ui/core";
import Skeleton from "@material-ui/lab/Skeleton";
import SearchOffIcon from "@material-ui/icons/LocationOff";

import PlaceDetails from "../placeDetails/PlaceDetails";
import useStyles from "./style";

const TYPE_LABELS = { restaurants: "Restaurants", hotels: "Hotels", attractions: "Attractions" };

const SkeletonCard = () => (
  <Card elevation={0}>
    <Skeleton variant="rect" height={180} animation="wave" />
    <CardContent>
      <Skeleton variant="text" width="70%" height={32} animation="wave" />
      <Skeleton variant="text" width="40%" animation="wave" />
      <Skeleton variant="text" width="90%" animation="wave" />
    </CardContent>
  </Card>
);

const Lists = ({ places, isLoading, selectedId, type, setType, rating, setRating }) => {
  const classes = useStyles();
  const cardRefs = useRef({});
  const pendingDetails = places.filter((p) => p.detailsLoading).length;

  // Scroll the clicked marker's card into view.
  useEffect(() => {
    cardRefs.current[selectedId]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedId]);

  return (
    <div className={classes.container}>
      <div className={classes.header}>
        <Typography variant="h5">Around you</Typography>
        <Typography variant="body2" color="textSecondary">
          {isLoading
            ? `Searching ${TYPE_LABELS[type].toLowerCase()} in this area…`
            : `${places.length} ${TYPE_LABELS[type].toLowerCase()} in the map area`}
        </Typography>

        <div className={classes.filters}>
          <TextField select size="small" variant="outlined" label="Type" value={type}
            onChange={(e) => setType(e.target.value)} className={classes.filter}>
            {Object.entries(TYPE_LABELS).map(([value, label]) => (
              <MenuItem key={value} value={value}>{label}</MenuItem>
            ))}
          </TextField>
          <TextField select size="small" variant="outlined" label="Rating" value={rating}
            onChange={(e) => setRating(e.target.value)} className={classes.filter}>
            <MenuItem value={0}>All ratings</MenuItem>
            <MenuItem value={3}>Above 3.0</MenuItem>
            <MenuItem value={4}>Above 4.0</MenuItem>
            <MenuItem value={4.5}>Above 4.5</MenuItem>
          </TextField>
        </div>

        {!isLoading && pendingDetails > 0 && (
          <div className={classes.progress}>
            <Typography variant="caption" color="textSecondary">
              Loading addresses and map pins… {pendingDetails} left
            </Typography>
            <LinearProgress color="secondary" />
          </div>
        )}
      </div>

      <div className={classes.list}>
        {isLoading ? (
          [0, 1, 2].map((i) => <SkeletonCard key={i} />)
        ) : places.length === 0 ? (
          <Box className={classes.empty}>
            <SearchOffIcon className={classes.emptyIcon} />
            <Typography variant="subtitle1">No places found here</Typography>
            <Typography variant="body2" color="textSecondary">
              Try moving the map, zooming out or lowering the rating filter.
            </Typography>
          </Box>
        ) : (
          places.map((place) => (
            <div key={place.location_id} ref={(el) => { cardRefs.current[place.location_id] = el; }}>
              <PlaceDetails place={place} selected={place.location_id === selectedId} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Lists;
