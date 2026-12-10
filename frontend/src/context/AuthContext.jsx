import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axiosInstance from '../lib/axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        try {
          const { data } = await axiosInstance.get('/auth/me');
          setUser(data.user);
          setToken(storedToken);
        } catch (error) {
          console.error('Auth check failed:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Register function
  const register = async (name, email, password) => {
    try {
      const { data } = await axiosInstance.post('/auth/register', {
        name, email, password
      });

      return {
        success: true,
        message: data.message,
        requiresVerification: data.requiresVerification,
        emailSent: data.emailSent,
        user: data.user
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Registration failed. Please try again.'
      };
    }
  };

  // Login function
  const login = async (email, password) => {
    try {
      const { data } = await axiosInstance.post('/auth/login', {
        email, password
      });

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);

      return {
        success: true,
        user: data.user
      };
    } catch (error) {
      if (error.response?.status === 403) {
        return {
          success: false,
          error: error.response?.data?.message || 'Please verify your email.',
          requiresVerification: true,
          email: email
        };
      }
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed. Please check your credentials.'
      };
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  // Resend verification email
  const resendVerification = async (email) => {
    try {
      const { data } = await axiosInstance.post('/auth/resend-verification', { email });
      return { success: true, message: data.message };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to resend verification email.'
      };
    }
  };

  // Verify email with token
  const verifyEmail = useCallback(async (token) => {
    try {
      const { data } = await axiosInstance.get(`/auth/verify-email/${token}`);

      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
      }

      return { success: true, message: data.message, user: data.user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Verification failed. Please try again.'
      };
    }
  }, []);

  // Forgot password
  const forgotPassword = async (email) => {
    try {
      const { data } = await axiosInstance.post('/auth/forgot-password', { email });
      return { success: true, message: data.message };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to send reset email.'
      };
    }
  };

  // Reset password
  const resetPassword = async (token, password) => {
    try {
      const { data } = await axiosInstance.post(`/auth/reset-password/${token}`, { password });

      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
      }

      return { success: true, message: data.message };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Password reset failed.'
      };
    }
  };

  // Change password
  const changePassword = async (currentPassword, newPassword) => {
    try {
      const { data } = await axiosInstance.post('/auth/change-password', {
        currentPassword, newPassword
      });
      if (data.token) {
        localStorage.setItem('token', data.token);
        setToken(data.token);
      }
      return { success: true, message: data.message };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to change password.'
      };
    }
  };

  const value = {
    user,
    token,
    loading,
    register,
    login,
    logout,
    resendVerification,
    verifyEmail,
    forgotPassword,
    resetPassword,
    changePassword,
    isAuthenticated: !!token && !!user,
    isLoading: loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
