'use client';
import { ReactNode } from 'react';
import { Box, Container } from '@mui/material';
import { Navigation } from './Navigation';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <Box 
      sx={{ 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column',
        backgroundColor: '#fafafa',
      }}
    >
      <Navigation />
      <Box
        component="main" 
        sx={{ 
          flex: 1, 
          py: 4,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
