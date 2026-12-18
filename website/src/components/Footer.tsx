'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SitemarkIcon from './SitemarkIcon';
import {
  contactEmail,
  discoveryHref,
  linkedInJobsUrl,
  linkedInUrl,
  offerings,
  scorecardHref,
} from '@/content/site';

function Copyright() {
  return (
    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
      {'Copyright © '}
      <Link color="text.secondary" href="https://nextmunday.com/">
        NextMunday, LLC
      </Link>
      &nbsp;
      {new Date().getFullYear()}
    </Typography>
  );
}

export default function Footer() {
  return (
    <Container
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: { xs: 4, sm: 8 },
        py: { xs: 8, sm: 10 },
        textAlign: { sm: 'center', md: 'left' },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          width: '100%',
          justifyContent: 'space-between',
          gap: 4,
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, maxWidth: 360 }}>
          <SitemarkIcon />
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
            Fractional CTO and privacy-first IT consulting for SMEs. Founded by Derek
            Munday.
          </Typography>
          <Link variant="body2" href={scorecardHref}>
            Request a Data Ownership Scorecard
          </Link>
          <Link color="text.secondary" variant="body2" href={discoveryHref}>
            Schedule a discovery call
          </Link>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
            Services
          </Typography>
          {offerings.map((offering) => (
            <Link
              key={offering.id}
              color="text.secondary"
              variant="body2"
              href={`/services#${offering.id}`}
            >
              {offering.title}
            </Link>
          ))}
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
            Company
          </Typography>
          <Link color="text.secondary" variant="body2" href="/about">
            About
          </Link>
          <Link color="text.secondary" variant="body2" href="/#industries">
            Industries
          </Link>
          <Link color="text.secondary" variant="body2" href={linkedInUrl}>
            LinkedIn
          </Link>
          <Link color="text.secondary" variant="body2" href={linkedInJobsUrl}>
            Careers
          </Link>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
            Legal
          </Typography>
          <Link color="text.secondary" variant="body2" href="/terms">
            Terms
          </Link>
          <Link color="text.secondary" variant="body2" href="/privacy">
            Privacy
          </Link>
          <Link color="text.secondary" variant="body2" href="/cookie-policy">
            Cookie policy
          </Link>
          <Link color="text.secondary" variant="body2" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </Link>
        </Box>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          pt: { xs: 4, sm: 8 },
          width: '100%',
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <div>
          <Link color="text.secondary" variant="body2" href="/privacy">
            Privacy Policy
          </Link>
          <Typography sx={{ display: 'inline', mx: 0.5, opacity: 0.5 }}>
            &nbsp;•&nbsp;
          </Typography>
          <Link color="text.secondary" variant="body2" href="/terms">
            Terms of Service
          </Link>
          <Copyright />
        </div>
        <Stack direction="row" spacing={1} sx={{ color: 'text.secondary' }}>
          <IconButton
            color="inherit"
            size="small"
            href={linkedInUrl}
            aria-label="LinkedIn"
            sx={{ alignSelf: 'center' }}
          >
            <LinkedInIcon />
          </IconButton>
        </Stack>
      </Box>
    </Container>
  );
}
