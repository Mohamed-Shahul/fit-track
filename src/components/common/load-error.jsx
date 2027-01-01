import { Alert, Button } from "@mui/material";

const LoadError = ({ onRetry }) => (
  <Alert
    severity="error"
    action={
      <Button color="inherit" size="small" onClick={onRetry}>
        Try again
      </Button>
    }
  >
    Your workouts could not be loaded right now.
  </Alert>
);

export default LoadError;
