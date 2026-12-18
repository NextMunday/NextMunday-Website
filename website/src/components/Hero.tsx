'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { discoveryHref, scorecardHref } from '@/content/site';

const facts = [
  'SMEs of 15–250 people',
  'Sovereign, hybrid, and open-source options',
  'Insurance, questionnaire, and audit readiness',
];

export default function Hero() {
  return (
    <Box
      id="hero"
      sx={(theme) => ({
        width: '100%',
        backgroundRepeat: 'no-repeat',
        backgroundImage:
          'radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 90%), transparent)',
        ...theme.applyStyles('dark', {
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 16%), transparent)',
        }),
      })}
    >
      <Container
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pt: { xs: 14, sm: 20 },
          pb: { xs: 8, sm: 12 },
        }}
      >
        <Stack
          spacing={2}
          useFlexGap
          sx={{ alignItems: 'center', width: { xs: '100%', sm: '100%' }, maxWidth: 820 }}
        >
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', letterSpacing: 1.2, fontWeight: 700 }}
          >
            Fractional CTO · Founded by Derek Munday
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontSize: 'clamp(2.4rem, 7vw, 3.5rem)',
              textAlign: 'center',
            }}
          >
            IT leadership that leaves you{' '}
            <Typography
              component="span"
              variant="h1"
              sx={(theme) => ({
                fontSize: 'inherit',
                color: 'primary.main',
                ...theme.applyStyles('dark', {
                  color: 'primary.light',
                }),
              })}
            >
              in control of your data
            </Typography>
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'text.secondary', textAlign: 'center', maxWidth: 680 }}
          >
            NextMunday helps organizations of 15–250 people understand, define, and
            secure their IT infrastructure. Architectures favor data ownership and
            privacy — sovereign, hybrid, and open-source options over vendor lock-in.
          </Typography>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            useFlexGap
            sx={{ pt: 2, width: { xs: '100%', sm: 'auto' } }}
          >
            <Button
              variant="contained"
              color="primary"
              size="large"
              href={scorecardHref}
              sx={{ whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.3 }}
            >
              Request a Data Ownership Scorecard
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              href={discoveryHref}
              sx={{ whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.3 }}
            >
              Schedule a discovery call
            </Button>
          </Stack>
          <Button component={NextLink} href="/services" size="small" sx={{ mt: 1 }}>
            See scope and timelines
          </Button>
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{ pt: 2, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            {facts.map((fact) => (
              <Chip key={fact} label={fact} variant="outlined" size="small" />
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
