import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  mapContainer: {
    position: 'relative',
    height: '100%',
    width: '100%',
    [theme.breakpoints.down('sm')]: { height: '70vh' },
  },
  loadingPill: {
    position: 'absolute',
    top: theme.spacing(2),
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 2,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1, 2),
    borderRadius: 999,
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
  },
  markerContainer: {
    position: 'absolute',
    // Bottom of the pointer sits on the place's coordinates.
    transform: 'translate(-50%, calc(-100% - 8px))',
    zIndex: 1,
    cursor: 'pointer',
    '&:hover': { zIndex: 3 },
  },
  markerSelected: {
    zIndex: 4,
  },
  pin: {
    color: theme.palette.primary.main,
  },
  paper: {
    position: 'relative',
    width: 120,
    padding: 6,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    border: '2px solid transparent',
    transition: 'transform 150ms ease',
    // Small pointer under the card, aimed at the place's location.
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: -8,
      left: '50%',
      transform: 'translateX(-50%)',
      borderLeft: '8px solid transparent',
      borderRight: '8px solid transparent',
      borderTop: `8px solid ${theme.palette.background.paper}`,
    },
    '&:hover': { transform: 'scale(1.05)' },
  },
  paperSelected: {
    borderColor: theme.palette.secondary.main,
    transform: 'scale(1.08)',
  },
  image: {
    width: '100%',
    height: 64,
    objectFit: 'cover',
    borderRadius: 8,
  },
  markerName: {
    fontWeight: 600,
    width: '100%',
    marginTop: 4,
  },
  star: {
    color: theme.palette.secondary.main,
  },
}));
