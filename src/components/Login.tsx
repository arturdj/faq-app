import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Box,
  Typography,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login: React.FC = () => {
  const { login, isLoading, isAuthenticated, isAdmin } = useAuth();
  const [error, setError] = useState<string>('');
  const navigate = useNavigate();

  // Redirect authenticated users
  useEffect(() => {
    console.log('Login component auth state:', { isAuthenticated, isAdmin, isLoading });
    
    if (isAuthenticated && isAdmin) {
      console.log('Redirecting admin user to /admin');
      navigate('/admin');
    } else if (isAuthenticated && !isAdmin) {
      console.log('Redirecting regular user to /');
      navigate('/');
    }
  }, [isAuthenticated, isAdmin, navigate, isLoading]);

  const handleGoogleLogin = async () => {
    try {
      setError('');
      await login();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sign in with Google. Please try again.';
      setError(errorMessage);
      console.error('Login error:', err);
    }
  };

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <Container maxWidth="sm">
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  // Don't show login form if already authenticated
  if (isAuthenticated) {
    return null;
  }

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            width: '100%',
            textAlign: 'center',
          }}
        >
          <Typography variant="h4" component="h1" gutterBottom>
            FAQ Admin
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Sign in to manage FAQ content
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <Button
            variant="contained"
            size="large"
            startIcon={
              isLoading ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <GoogleIcon />
              )
            }
            onClick={handleGoogleLogin}
            disabled={isLoading}
            sx={{
              py: 1.5,
              px: 4,
              fontSize: '1.1rem',
            }}
          >
            {isLoading ? 'Signing in...' : 'Sign in with Google'}
          </Button>

          <Typography variant="caption" display="block" sx={{ mt: 3, color: 'text.secondary' }}>
            Only authorized administrators can access the FAQ management system
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;
