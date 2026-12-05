import React from "react";
import {
  Box,
  Card,
  Typography,
  Button,
  CardMedia,
  CardContent,
  CardActions,
  Chip,
} from "@material-ui/core";
import Rating from "@material-ui/lab/Rating";
import Skeleton from "@material-ui/lab/Skeleton";
import LocationOnIcon from "@material-ui/icons/LocationOn";
import EmojiEventsIcon from "@material-ui/icons/EmojiEvents";
import OpenInNewIcon from "@material-ui/icons/OpenInNew";

import useStyles from "./style";

const FALLBACK_IMAGE = `${process.env.PUBLIC_URL}/placeholder.svg`;

function PlaceDetails({ place, selected }) {
  const classes = useStyles();
  const tags = place.category ? place.category.split(",").map((t) => t.trim()).filter(Boolean) : [];

  return (
    <Card elevation={selected ? 8 : 2} className={`${classes.card} ${selected ? classes.selected : ""}`}>
      <Box position="relative">
        <CardMedia className={classes.media} image={place.photo || FALLBACK_IMAGE} title={place.name} />
        {place.status && <Chip size="small" label={place.status} className={classes.status} />}
        {place.price_level && <Chip size="small" label={place.price_level} className={classes.price} />}
      </Box>

      <CardContent className={classes.content}>
        <Typography variant="h6" className={classes.name}>{place.name}</Typography>

        <Box className={classes.ratingRow}>
          <Rating size="small" value={Number(place.rating)} precision={0.5} readOnly classes={{ iconFilled: classes.rating }} />
          <Typography variant="body2" color="textSecondary">
            {Number(place.rating).toFixed(1)} · {place.num_reviews.toLocaleString()} review{place.num_reviews === 1 ? "" : "s"}
          </Typography>
        </Box>

        {place.ranking && (
          <Typography variant="body2" className={classes.iconLine}>
            <EmojiEventsIcon fontSize="small" className={classes.lineIcon} /> {place.ranking}
          </Typography>
        )}

        {place.detailsLoading ? (
          <Box className={classes.iconLine}>
            <LocationOnIcon fontSize="small" className={classes.lineIcon} />
            <Skeleton variant="text" width="80%" animation="wave" />
          </Box>
        ) : (
          place.address && (
            <Typography variant="body2" color="textSecondary" className={classes.iconLine}>
              <LocationOnIcon fontSize="small" className={classes.lineIcon} /> {place.address}
            </Typography>
          )
        )}

        {tags.length > 0 && (
          <Box className={classes.tags}>
            {tags.map((tag) => <Chip key={tag} size="small" variant="outlined" label={tag} />)}
          </Box>
        )}
      </CardContent>

      <CardActions className={classes.actions}>
        <Button
          size="small"
          variant="contained"
          color="secondary"
          disableElevation
          endIcon={<OpenInNewIcon fontSize="small" />}
          onClick={() => window.open(place.web_url, "_blank", "noopener")}
        >
          View on TripAdvisor
        </Button>
      </CardActions>
    </Card>
  );
}

export default PlaceDetails;
