import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Box, Grid, Button } from '@mui/material';

import { Form } from 'src/components/hook-form';
import { NodeRenderer } from 'src/components/dynamic-form';
import { buildSchema, fillDataJson, buildDefaultValues } from 'src/components/dynamic-form/helpers';

export default function DashboardForm({ data }) {
  const schema = useMemo(() => buildSchema(data), [data]);

  const defaultValues = useMemo(() => buildDefaultValues(data), [data]);

  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues,
  });

  const handleSubmit = (values) => {
    console.log('values:', values);
    const result = fillDataJson(data, values);
    console.log('result:', result);
  };

  return (
    <Form methods={methods} onSubmit={methods.handleSubmit(handleSubmit)}>
      <Box p={4}>
        <Grid container spacing={3} mb={4}>
          <NodeRenderer node={data.appHdr.element} />
        </Grid>

        <Button type="submit" variant="contained">
          submit
        </Button>
      </Box>
    </Form>
  );
}
