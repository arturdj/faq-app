import React, { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../types/faq';
import { AuthContext, type AuthContextType } from './AuthContextDefinition';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage or session)
    const checkAuthStatus = async () => {
      try {
        const storedUser = localStorage.getItem('faq_user');
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          setUser(userData);
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (): Promise<void> => {
    setIsLoading(true);
    try {
      // Check if Google OAuth script is loaded
      if (!window.google) {
        throw new Error('Google OAuth library not loaded. Please refresh the page and try again.');
      }

      // Validate client ID
      const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
      if (!clientId || clientId === 'your_actual_client_id_here.apps.googleusercontent.com') {
        throw new Error('Google Client ID not configured. Please check your environment variables.');
      }

      const response = await new Promise<{ access_token: string }>((resolve, reject) => {
        try {
          window.google.accounts.oauth2.initTokenClient({
            client_id: clientId,
            scope: 'openid email profile',
            callback: (response: { access_token?: string; error?: string }) => {
              if (response.error) {
                reject(new Error(`OAuth error: ${response.error}`));
              } else if (response.access_token) {
                resolve({ access_token: response.access_token });
              } else {
                reject(new Error('No access token received from Google'));
              }
            },
          }).requestAccessToken();
        } catch (error) {
          reject(new Error(`Failed to initialize OAuth client: ${error}`));
        }
      });

      // Get user info from Google
      const userInfoResponse = await fetch(
        `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${response.access_token}`
      );
      
      if (!userInfoResponse.ok) {
        throw new Error(`Failed to fetch user info: ${userInfoResponse.status} ${userInfoResponse.statusText}`);
      }
      
      const userInfo = await userInfoResponse.json();
      
      // Validate user info
      if (!userInfo.email || !userInfo.name) {
        throw new Error('Incomplete user information received from Google');
      }

      // Check if user is admin (you can customize this logic)
      const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || '').split(',').map((email: string) => email.trim());
      const isAdmin = adminEmails.includes(userInfo.email);

      const userData: User = {
        id: userInfo.id,
        name: userInfo.name,
        email: userInfo.email,
        avatar: userInfo.picture,
        isAdmin,
      };

      setUser(userData);
      localStorage.setItem('faq_user', JSON.stringify(userData));
      localStorage.setItem('faq_access_token', response.access_token);
      
      console.log('Login successful:', {
        user: userData,
        isAdmin: userData.isAdmin,
        adminEmails: adminEmails
      });
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = (): void => {
    setUser(null);
    localStorage.removeItem('faq_user');
    localStorage.removeItem('faq_access_token');
  };

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.isAdmin || false,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


// Extend Window interface for Google OAuth
declare global {
  interface Window {
    google: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (response: { access_token?: string; error?: string }) => void;
          }) => {
            requestAccessToken: () => void;
          };
        };
      };
    };
  }
}
