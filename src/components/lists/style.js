import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    [theme.breakpoints.down('sm')]: { height: 'auto' },
  },
  header: {
    padding: theme.spacing(3, 3, 2),
  },
  filters: {
    display: 'flex',
    gap: theme.spacing(1.5),
    marginTop: theme.spacing(2),
  },
  filter: {
    flex: 1,
    '& .MuiOutlinedInput-root': { backgroundColor: theme.palette.background.paper },
  },
  progress: {
    marginTop: theme.spacing(2),
    '& .MuiLinearProgress-root': { marginTop: 4, borderRadius: 4 },
  },
  list: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2.5),
    padding: theme.spacing(0.5, 3, 3),
    [theme.breakpoints.down('sm')]: { maxHeight: '70vh' },
  },
  empty: {
    textAlign: 'center',
    padding: theme.spacing(6, 2),
  },
  emptyIcon: {
    fontSize: 48,
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(1),
  },
}));
