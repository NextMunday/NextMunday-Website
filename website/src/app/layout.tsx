import * as React from 'react';
import type { Metadata } from 'next';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import AppFrame from '@/components/AppFrame';

const description =
  'NextMunday is Derek Munday’s fractional CTO and privacy-first IT consulting practice for SMEs. Start with a Data Ownership Scorecard.';

export const metadata: Metadata = {
  metadataBase: new URL('https://nextmunday.com'),
  title: {
    default: 'NextMunday | Fractional CTO and privacy-first IT consulting',
    template: '%s | NextMunday',
  },
  description,
  openGraph: {
    title: 'NextMunday | Fractional CTO and privacy-first IT consulting',
    description,
    url: 'https://nextmunday.com',
    siteName: 'NextMunday',
    type: 'website',
  },
};

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript attribute="class" />
        <AppFrame>{props.children}</AppFrame>
      </body>
    </html>
  );
}
