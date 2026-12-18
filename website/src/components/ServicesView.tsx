'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import CallToAction from '@/components/CallToAction';
import { contactHref, offerings } from '@/content/site';

export default function ServicesView() {
  return (
    <>
      <Container maxWidth="lg" sx={{ pt: { xs: 14, sm: 18 }, pb: { xs: 4, sm: 6 } }}>
        <Stack spacing={2} sx={{ maxWidth: 760 }}>
          <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700 }}>
            Services
          </Typography>
          <Typography component="h1" variant="h3">
            Scope, outcomes, and typical timelines
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            NextMunday is a fractional CTO and privacy-first IT consulting practice for
            SMEs. Work starts with a clear picture of data ownership, then architecture,
            then the controls insurers and customers ask for. Fees are confirmed in a
            statement of work. This page does not list prices.
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', pt: 1 }}>
            {offerings.map((offering) => (
              <Chip
                key={offering.id}
                label={offering.title}
                component="a"
                href={`#${offering.id}`}
                clickable
                variant="outlined"
              />
            ))}
          </Stack>
        </Stack>
        <Stack divider={<Divider flexItem />} spacing={0} sx={{ mt: { xs: 4, sm: 6 } }}>
          {offerings.map((offering) => (
            <Box
              key={offering.id}
              id={offering.id}
              sx={{
                scrollMarginTop: 120,
                py: { xs: 4, sm: 6 },
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1.6fr 0.8fr' },
                gap: 3,
              }}
            >
              <Box>
                <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
                  <Chip size="small" color="primary" label={offering.step} />
                  <Chip size="small" variant="outlined" label={offering.duration} />
                </Stack>
                <Typography component="h2" variant="h4" gutterBottom>
                  {offering.title}
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2 }}>
                  {offering.summary}
                </Typography>
                <Typography variant="subtitle2" gutterBottom>
                  What you receive
                </Typography>
                <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                  {offering.outcomes.map((outcome) => (
                    <Typography component="li" variant="body2" key={outcome} sx={{ mb: 0.75 }}>
                      {outcome}
                    </Typography>
                  ))}
                </Box>
                {offering.note ? (
                  <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
                    {offering.note}
                  </Typography>
                ) : null}
              </Box>
              <Card variant="outlined" sx={{ p: 3, alignSelf: 'start' }}>
                <Typography variant="overline" sx={{ color: 'text.secondary' }}>
                  Typical timeline
                </Typography>
                <Typography variant="h5" gutterBottom>
                  {offering.duration}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                  A statement of work sets the scope for your environment. Timeline shifts
                  with sites, systems, and how many frameworks are in scope.
                </Typography>
                <Button variant="contained" fullWidth href={contactHref(offering.subject)}>
                  {offering.id === 'scorecard' ? 'Request a Scorecard' : 'Talk about this phase'}
                </Button>
              </Card>
            </Box>
          ))}
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 760, pb: 2 }}>
          NextMunday does not provide legal advice. Readiness work is not a certification,
          an audit opinion, or a guarantee of insurance renewal.{' '}
          <Button component={NextLink} href="/about" size="small">
            About the practice
          </Button>
        </Typography>
      </Container>
      <CallToAction />
    </>
  );
}
