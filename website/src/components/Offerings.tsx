'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { contactHref, offerings } from '@/content/site';

export default function Offerings() {
  return (
    <Container id="offerings" maxWidth="lg" sx={{ py: { xs: 8, sm: 12 }, scrollMarginTop: 96 }}>
      <Box sx={{ width: { sm: '100%', md: '70%' }, mb: { xs: 3, sm: 6 } }}>
        <Typography component="h2" variant="h4" gutterBottom sx={{ color: 'text.primary' }}>
          Start with a Scorecard. Expand only when it earns the next step.
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Engagements follow a land-and-expand path. Most firms begin with the Data
          Ownership Scorecard. You can also enter at Phase 1, or at Phase 3 when the
          architecture is already defined. Fees are scoped in a statement of work and
          are not listed on this site.
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {offerings.map((offering) => {
          const featured = offering.id === 'scorecard';
          return (
            <Grid size={{ xs: 12, md: 6 }} key={offering.id}>
              <Card
                variant="outlined"
                sx={{
                  p: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderColor: featured ? 'primary.main' : 'divider',
                  borderWidth: featured ? 2 : 1,
                }}
              >
                <Stack direction="row" spacing={1} useFlexGap sx={{ mb: 1.5, flexWrap: 'wrap' }}>
                  <Chip size="small" label={offering.step} color={featured ? 'primary' : 'default'} />
                  <Chip size="small" variant="outlined" label={offering.duration} />
                </Stack>
                <Typography component="h3" variant="h5" gutterBottom>
                  {offering.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                  {offering.summary}
                </Typography>
                <Box component="ul" sx={{ m: 0, pl: 2.5, color: 'text.primary', flexGrow: 1 }}>
                  {offering.outcomes.map((outcome) => (
                    <Typography component="li" variant="body2" key={outcome} sx={{ mb: 0.75 }}>
                      {outcome}
                    </Typography>
                  ))}
                </Box>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mt: 2 }}>
                  <Button variant={featured ? 'contained' : 'outlined'} href={contactHref(offering.subject)}>
                    {featured ? 'Request a Scorecard' : 'Request this engagement'}
                  </Button>
                  <Button component={NextLink} href={`/services#${offering.id}`}>
                    View scope
                  </Button>
                </Stack>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
}
