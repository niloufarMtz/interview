import { useState, useEffect } from 'react';

import { Box, Typography } from '@mui/material';

import DashboardForm from './dashboard-form';

export default function DashboardView() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/data.json')
      .then((resp) => resp.json())
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <>Loading...</>;

  if (!data) return <>No Data</>;

  return (
    <>
      <Typography variant="h3" textAlign="center">
        Welcome to RUNC!
      </Typography>
      <Box mt={4}>
        <DashboardForm data={data} />
      </Box>
    </>
  );
}
