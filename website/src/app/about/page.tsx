import type { Metadata } from 'next';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { contactEmail, discoveryHref, linkedInUrl, scorecardHref } from '@/content/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'NextMunday is the fractional CTO and privacy-first IT consulting practice founded by Derek Munday for SMEs of 15–250 people.',
};

export default function About() {
  return (
    <Container maxWidth="md" sx={{ pt: { xs: 14, sm: 18 }, pb: { xs: 8, sm: 12 } }}>
      <Stack spacing={3}>
        <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700 }}>
          About NextMunday
        </Typography>
        <Typography component="h1" variant="h3">
          A fractional CTO practice for firms that need to own their data
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          NextMunday was founded by Derek Munday. The practice works with small and
          mid-sized organizations, typically 15 to 250 employees, that handle sensitive
          or regulated data and do not have in-house architecture and security
          leadership.
        </Typography>
        <Typography variant="body1">
          The work is strategic IT leadership: understand the current infrastructure,
          define a target that maximizes data ownership and privacy, and secure it with
          controls a leadership team can explain to an insurer, a customer, or an
          auditor. Sovereign, hybrid, and open-source options are evaluated alongside
          commercial products so the answer is not automatic vendor lock-in.
        </Typography>
        <Box>
          <Typography component="h2" variant="h5" gutterBottom>
            Who it is for
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Healthcare practices and clinics, legal and professional services, financial
            advisory and accounting firms, defense-supply-chain manufacturers, and B2B
            or SaaS companies. The usual trigger is a cyber-insurance renewal, an
            enterprise security questionnaire, a compliance obligation, a cloud
            migration, or a near-miss that made the current stack hard to defend.
          </Typography>
        </Box>
        <Box>
          <Typography component="h2" variant="h5" gutterBottom>
            What an engagement is not
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            NextMunday is not a commodity help desk, and it does not replace your MSP.
            An assessment is not a penetration test. Readiness work is not a SOC 2
            report, a CMMC certification, or any other audit opinion. NextMunday does
            not claim those certifications for itself. Formal audits stay with an
            independent assessor. The practice also does not publish legal advice.
          </Typography>
        </Box>
        <Box>
          <Typography component="h2" variant="h5" gutterBottom>
            Company
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            NextMunday, LLC is registered in Georgia, United States, and works with
            clients remotely. Email {contactEmail} to request a Data Ownership Scorecard
            or a discovery call.
          </Typography>
        </Box>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} useFlexGap>
          <Button variant="contained" href={scorecardHref}>
            Request a Scorecard
          </Button>
          <Button variant="outlined" href={discoveryHref}>
            Schedule a discovery call
          </Button>
          <Button component={NextLink} href="/services">
            View services
          </Button>
          <Button href={linkedInUrl}>
            LinkedIn
          </Button>
        </Stack>
      </Stack>
    </Container>
  );
}
