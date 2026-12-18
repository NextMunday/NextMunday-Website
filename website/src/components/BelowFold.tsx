'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { painPoints } from '@/content/site';

export default function BelowFold() {
  return (
    <Container id="problems" maxWidth="lg" sx={{ py: { xs: 4, sm: 8 }, scrollMarginTop: 96 }}>
      <Box
        sx={{
          color: 'white',
          bgcolor: 'grey.900',
          borderRadius: '16px',
          py: { xs: 6, sm: 10 },
          px: { xs: 2, sm: 4, md: 6 },
        }}
      >
        <Stack spacing={{ xs: 3, sm: 6 }} sx={{ alignItems: 'center' }}>
          <Box sx={{ width: { sm: '100%', md: '70%' }, textAlign: 'center' }}>
            <Typography component="h2" variant="h4" gutterBottom>
              A ticket queue will not answer these questions
            </Typography>
            <Typography variant="body1" sx={{ color: 'grey.400' }}>
              Commodity MSPs run tickets. Cloud-only consultancies often lock clients
              into a black-box stack. Neither tells an owner where the data lives, who
              can reach it, or whether the firm can leave.
            </Typography>
          </Box>
          <Grid container spacing={2}>
            {painPoints.map((item) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.title}>
                <Stack
                  component={Card}
                  spacing={1}
                  sx={{
                    color: 'inherit',
                    p: 3,
                    height: '100%',
                    borderColor: 'hsla(220, 25%, 25%, 0.3)',
                    backgroundColor: 'grey.800',
                  }}
                >
                  <Typography gutterBottom sx={{ fontWeight: 'medium' }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'grey.400' }}>
                    {item.body}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ width: { sm: '100%', md: '70%' }, textAlign: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 500 }}>
              NextMunday provides that strategic IT leadership, and designs the
              architecture so data ownership and privacy stay with you.
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Container>
  );
}
