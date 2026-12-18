'use client';
import * as React from 'react';
import { styled, alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import Stack from '@mui/material/Stack';
import MenuIcon from '@mui/icons-material/Menu';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import NextLink from 'next/link';
import ColorModeIconDropdown from '@/shared-theme/ColorModeIconDropdown';
import Sitemark from './SitemarkIcon';
import { discoveryHref, linkedInUrl, navItems, scorecardHref } from '@/content/site';

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
  backdropFilter: 'blur(24px)',
  border: '1px solid',
  borderColor: (theme.vars || theme).palette.divider,
  backgroundColor: theme.vars
    ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.4)`
    : alpha(theme.palette.background.default, 0.4),
  boxShadow: (theme.vars || theme).shadows[1],
  padding: '8px 12px',
}));

export default function AppAppBar() {
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <AppBar
      position="fixed"
      enableColorOnDark
      sx={{
        boxShadow: 0,
        bgcolor: 'transparent',
        backgroundImage: 'none',
        mt: 'calc(var(--template-frame-height, 0px) + 28px)',
      }}
    >
      <Container maxWidth="lg">
        <StyledToolbar variant="dense" disableGutters>
          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', px: 0 }}>
            <Sitemark />
            <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
              {navItems.map((item) => (
                <Button
                  key={item.href}
                  component={NextLink}
                  href={item.href}
                  variant="text"
                  color="info"
                  size="small"
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          </Box>
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              gap: 1,
              alignItems: 'center',
            }}
          >
            <IconButton
              color="inherit"
              size="small"
              href={linkedInUrl}
              aria-label="LinkedIn"
              sx={{ alignSelf: 'center', color: 'text.secondary' }}
            >
              <LinkedInIcon />
            </IconButton>
            <Button variant="outlined" color="primary" size="small" href={discoveryHref}>
              Discovery call
            </Button>
            <Button variant="contained" color="primary" size="small" href={scorecardHref}>
              Request a Scorecard
            </Button>
            <ColorModeIconDropdown aria-label="Color mode" />
          </Box>
          <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1 }}>
            <ColorModeIconDropdown size="medium" aria-label="Color mode" />
            <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="top"
              open={open}
              onClose={toggleDrawer(false)}
              slotProps={{
                paper: {
                  sx: {
                    top: 'var(--template-frame-height, 0px)',
                  },
                },
              }}
            >
              <Box sx={{ p: 2, backgroundColor: 'background.default' }}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <IconButton onClick={toggleDrawer(false)} aria-label="Close menu">
                    <CloseRoundedIcon />
                  </IconButton>
                </Box>
                <Stack spacing={1} sx={{ mt: 1 }}>
                  {navItems.map((item) => (
                    <Button
                      key={item.href}
                      component={NextLink}
                      href={item.href}
                      onClick={toggleDrawer(false)}
                      color="info"
                      sx={{ justifyContent: 'flex-start' }}
                    >
                      {item.label}
                    </Button>
                  ))}
                  <Button
                    component={NextLink}
                    href="/#faq"
                    onClick={toggleDrawer(false)}
                    color="info"
                    sx={{ justifyContent: 'flex-start' }}
                  >
                    FAQ
                  </Button>
                  <Button color="primary" variant="contained" fullWidth href={scorecardHref}>
                    Request a Scorecard
                  </Button>
                  <Button color="primary" variant="outlined" fullWidth href={discoveryHref}>
                    Schedule a discovery call
                  </Button>
                </Stack>
              </Box>
            </Drawer>
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}
