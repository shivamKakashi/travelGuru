import React, { useState } from "react";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField, InputAdornment } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import SearchIcon from "@material-ui/icons/Search";

import cities from "../header/in.json";

const useStyles = makeStyles((theme) => ({
  input: {
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
    borderRadius: 999,
    "& fieldset": { border: "none" },
  },
  large: {
    fontSize: "1.05rem",
    padding: "6px 12px !important",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  },
}));

// City picker shared by the header and the homepage hero.
// Calls onSelect({ city, lat, lng }) with numeric coordinates.
const CitySearch = ({ onSelect, size = "small", placeholder = "Search a city", className }) => {
  const classes = useStyles();
  const [value, setValue] = useState(null);

  return (
    <Autocomplete
      className={className}
      options={cities}
      getOptionLabel={(option) => `${option.city}, ${option.admin_name}`}
      value={value}
      onChange={(_event, city) => {
        setValue(city);
        if (city) onSelect({ city: city.city, lat: Number(city.lat), lng: Number(city.lng) });
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder={placeholder}
          variant="outlined"
          size="small"
          inputProps={{ ...params.inputProps, "aria-label": placeholder }}
          InputProps={{
            ...params.InputProps,
            className: `${params.InputProps.className} ${classes.input} ${size === "large" ? classes.large : ""}`,
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize={size === "large" ? "default" : "small"} />
              </InputAdornment>
            ),
          }}
        />
      )}
    />
  );
};

export default CitySearch;
