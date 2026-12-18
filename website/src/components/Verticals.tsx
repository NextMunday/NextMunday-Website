'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { verticals } from '@/content/site';

export default function Verticals() {
  return (
    <Container id="industries" maxWidth="lg" sx={{ py: { xs: 8, sm: 12 }, scrollMarginTop: 96 }}>
      <Box sx={{ width: { sm: '100%', md: '70%' }, mb: { xs: 3, sm: 6 } }}>
        <Typography component="h2" variant="h4" gutterBottom sx={{ color: 'text.primary' }}>
          Built for firms that cannot treat data as a side effect
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          The practice focuses on organizations where a breach, a failed questionnaire,
          or a vendor lock-in has a direct cost. Frameworks below are the ones we
          prepare for. NextMunday does not certify against them.
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {verticals.map((vertical) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={vertical.title}>
            <Card variant="outlined" sx={{ p: 3, height: '100%' }}>
              <Typography component="h3" variant="h6" gutterBottom>
                {vertical.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {vertical.body}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
