'use client';
import * as React from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import AppTheme from '@/shared-theme/AppTheme';
import AppAppBar from '@/components/AppAppBar';
import Footer from '@/components/Footer';

export default function AppFrame(props: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <AppTheme>
        <CssBaseline enableColorScheme />
        <AppAppBar />
        {props.children}
        <Divider />
        <Footer />
      </AppTheme>
    </AppRouterCacheProvider>
  );
}
