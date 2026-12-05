import React from "react";
import { ButtonBase, Tooltip } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";

import { PROFILES } from "../../theme";

const useStyles = makeStyles((theme) => ({
  group: {
    display: "flex",
    gap: theme.spacing(1),
    padding: theme.spacing(0.5),
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.14)",
  },
  swatch: {
    width: 30,
    height: 30,
    borderRadius: "50%",
    border: "2px solid transparent",
    boxShadow: "0 1px 3px rgba(0,0,0,0.35)",
    transition: "transform 150ms ease, border-color 150ms ease",
    "&:hover": { transform: "scale(1.1)" },
  },
  active: {
    borderColor: theme.palette.primary.contrastText,
    transform: "scale(1.1)",
  },
}));

// One round button per color profile, painted with its three colors.
const ThemeSwitcher = ({ profileId, setProfileId }) => {
  const classes = useStyles();

  return (
    <div className={classes.group} role="radiogroup" aria-label="Color profile">
      {Object.values(PROFILES).map(({ id, name, swatch: [dark, light, accent] }) => (
        <Tooltip key={id} title={name}>
          <ButtonBase
            role="radio"
            aria-checked={id === profileId}
            aria-label={`${name} color profile`}
            className={`${classes.swatch} ${id === profileId ? classes.active : ""}`}
            style={{
              background: `conic-gradient(${dark} 0 50%, ${light} 50% 75%, ${accent} 75% 100%)`,
            }}
            onClick={() => setProfileId(id)}
          />
        </Tooltip>
      ))}
    </div>
  );
};

export default ThemeSwitcher;
