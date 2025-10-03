import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Alert,
  Chip,
  Stack,
  Divider,
} from '@mui/material';
import { useAuth } from '../hooks/useAuth';
import type { User } from '../types/faq';

const OAuthDebugger: React.FC = () => {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [debugInfo, setDebugInfo] = useState<{
    googleLoaded: boolean;
    clientId: string;
    adminEmails: string;
    storedUser: string | null;
    storedToken: string | null;
    currentUser: User | null;
    isAuthenticated: boolean;
    isAdmin: boolean;
  } | null>(null);

  const checkGoogleScript = () => {
    const info = {
      googleLoaded: !!window.google,
      clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      adminEmails: import.meta.env.VITE_ADMIN_EMAILS,
      storedUser: localStorage.getItem('faq_user'),
      storedToken: localStorage.getItem('faq_access_token'),
      currentUser: user,
      isAuthenticated,
      isAdmin,
    };
    setDebugInfo(info);
  };

  const clearStorage = () => {
    localStorage.removeItem('faq_user');
    localStorage.removeItem('faq_access_token');
    setDebugInfo(null);
    window.location.reload();
  };

  return (
    <Box sx={{ p: 2 }}>
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            OAuth Debug Information
          </Typography>
          
          <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
            <Button variant="contained" onClick={checkGoogleScript}>
              Check Configuration
            </Button>
            <Button variant="outlined" color="warning" onClick={clearStorage}>
              Clear Storage & Reload
            </Button>
          </Stack>

          {debugInfo && (
            <Box>
              <Divider sx={{ my: 2 }} />
              
              <Stack spacing={2}>
                <Box>
                  <Typography variant="subtitle2">Google OAuth Status:</Typography>
                  <Chip 
                    label={debugInfo.googleLoaded ? 'Loaded' : 'Not Loaded'} 
                    color={debugInfo.googleLoaded ? 'success' : 'error'}
                  />
                </Box>

                <Box>
                  <Typography variant="subtitle2">Client ID:</Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
                    {debugInfo.clientId || 'Not configured'}
                  </Typography>
                  {debugInfo.clientId === 'your_actual_client_id_here.apps.googleusercontent.com' && (
                    <Alert severity="error" sx={{ mt: 1 }}>
                      Client ID is not configured! Please update your .env file.
                    </Alert>
                  )}
                </Box>

                <Box>
                  <Typography variant="subtitle2">Admin Emails:</Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                    {debugInfo.adminEmails || 'Not configured'}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="subtitle2">Authentication Status:</Typography>
                  <Stack direction="row" spacing={1}>
                    <Chip 
                      label={debugInfo.isAuthenticated ? 'Authenticated' : 'Not Authenticated'} 
                      color={debugInfo.isAuthenticated ? 'success' : 'default'}
                    />
                    <Chip 
                      label={debugInfo.isAdmin ? 'Admin' : 'Regular User'} 
                      color={debugInfo.isAdmin ? 'primary' : 'default'}
                    />
                  </Stack>
                </Box>

                {debugInfo.currentUser && (
                  <Box>
                    <Typography variant="subtitle2">Current User:</Typography>
                    <Typography variant="body2">
                      Name: {debugInfo.currentUser.name}<br/>
                      Email: {debugInfo.currentUser.email}<br/>
                      ID: {debugInfo.currentUser.id}
                    </Typography>
                  </Box>
                )}

                <Box>
                  <Typography variant="subtitle2">Storage Status:</Typography>
                  <Stack direction="row" spacing={1}>
                    <Chip 
                      label={debugInfo.storedUser ? 'User Stored' : 'No User Data'} 
                      color={debugInfo.storedUser ? 'success' : 'default'}
                    />
                    <Chip 
                      label={debugInfo.storedToken ? 'Token Stored' : 'No Token'} 
                      color={debugInfo.storedToken ? 'success' : 'default'}
                    />
                  </Stack>
                </Box>
              </Stack>
            </Box>
          )}

          <Divider sx={{ my: 2 }} />
          
          <Typography variant="body2" color="text.secondary">
            This component helps debug OAuth configuration issues. 
            Remove it from production builds.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default OAuthDebugger;
