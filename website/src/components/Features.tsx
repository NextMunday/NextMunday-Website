'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { approachSteps } from '@/content/site';

export default function Features() {
  const [selectedItemIndex, setSelectedItemIndex] = React.useState(0);
  const selected = approachSteps[selectedItemIndex];

  return (
    <Container id="approach" maxWidth="lg" sx={{ py: { xs: 8, sm: 12 }, scrollMarginTop: 96 }}>
      <Box sx={{ width: { sm: '100%', md: '68%' }, mb: { xs: 3, sm: 5 } }}>
        <Typography component="h2" variant="h4" gutterBottom sx={{ color: 'text.primary' }}>
          How an engagement moves
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Each phase has a defined outcome and a handoff. You do not have to buy the
          next phase to finish the one you are in.
        </Typography>
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 2,
          alignItems: 'stretch',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, flex: 1 }}>
          {approachSteps.map((step, index) => {
            const selectedItem = selectedItemIndex === index;
            return (
              <Box
                key={step.title}
                component={Button}
                onClick={() => setSelectedItemIndex(index)}
                sx={[
                  {
                    p: 2,
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    textTransform: 'none',
                    borderRadius: 1,
                  },
                  selectedItem && { backgroundColor: 'action.selected' },
                ]}
              >
                <Box>
                  <Typography
                    variant="overline"
                    sx={{ color: selectedItem ? 'primary.main' : 'text.secondary' }}
                  >
                    Step {index + 1}
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'text.primary' }}>
                    {step.title}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
        <Card
          variant="outlined"
          sx={{
            flex: 1.2,
            p: { xs: 3, sm: 4 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <Typography variant="overline" sx={{ color: 'primary.main' }}>
            Step {selectedItemIndex + 1}
          </Typography>
          <Typography component="h3" variant="h5" gutterBottom>
            {selected.title}
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            {selected.description}
          </Typography>
        </Card>
      </Box>
    </Container>
  );
}
