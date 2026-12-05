import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  appBar: {
    transition: 'background-color 300ms ease, color 300ms ease',
  },
  toolbar: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    minHeight: 68,
    [theme.breakpoints.down('xs')]: { flexWrap: 'wrap', padding: theme.spacing(1, 2) },
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    textAlign: 'left',
    borderRadius: theme.shape.borderRadius,
    padding: theme.spacing(0.5, 1),
    marginLeft: theme.spacing(-1),
  },
  logo: {
    fontSize: 34,
    color: theme.palette.secondary.main,
  },
  brandName: {
    lineHeight: 1.1,
  },
  tagline: {
    opacity: 0.8,
    display: 'none',
    [theme.breakpoints.up('sm')]: { display: 'block' },
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    [theme.breakpoints.down('xs')]: { width: '100%', justifyContent: 'space-between' },
  },
  search: {
    width: 260,
    [theme.breakpoints.down('xs')]: { flex: 1, width: 'auto' },
  },
}));
