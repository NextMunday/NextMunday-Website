'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { discoveryHref, scorecardHref } from '@/content/site';

export default function CallToAction() {
  return (
    <Container maxWidth="lg" sx={{ pb: { xs: 8, sm: 12 } }}>
      <Box
        sx={(theme) => ({
          borderRadius: '16px',
          px: { xs: 3, sm: 6 },
          py: { xs: 5, sm: 8 },
          textAlign: 'center',
          backgroundImage:
            'radial-gradient(ellipse 80% 80% at 50% 0%, hsl(180, 80%, 92%), transparent)',
          border: '1px solid',
          borderColor: 'divider',
          ...theme.applyStyles('dark', {
            backgroundImage:
              'radial-gradient(ellipse 80% 80% at 50% 0%, hsl(180, 40%, 16%), transparent)',
          }),
        })}
      >
        <Typography component="h2" variant="h4" gutterBottom>
          Request a Data Ownership Scorecard
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: 'text.secondary', maxWidth: 640, mx: 'auto', mb: 3 }}
        >
          One to two weeks. A 0–100 grade, the top 10 risks, a written Scorecard, and
          a 60-minute readout with leadership. If you already know you need a broader
          look, schedule a discovery call instead.
        </Typography>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          useFlexGap
          sx={{ justifyContent: 'center' }}
        >
          <Button variant="contained" color="primary" size="large" href={scorecardHref}>
            Request a Scorecard
          </Button>
          <Button variant="outlined" color="primary" size="large" href={discoveryHref}>
            Schedule a discovery call
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}
