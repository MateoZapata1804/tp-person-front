import { CircularProgress, Box } from '@mui/material';

type Props = {
  isLoading: boolean;
};

function AppSpinner({ isLoading }: Props) {
  return (
    isLoading && (
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(255, 255, 255, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999, // que quede encima de todo
        }}
      >
        <CircularProgress />
      </Box>
    )
  );
}

export default AppSpinner;
