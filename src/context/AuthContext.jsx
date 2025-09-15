import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token'));

const [user, setUser] = useState(() => {
  if (!token) return null;
  try {
    return JSON.parse(atob(token)); // token se user info rebuild
  } catch (error) {
    localStorage.removeItem('token');
    return null;
  }
});

const [loading, setLoading] = useState(true);

useEffect(() => {
  setLoading(false); // initial auth check complete
}, []);


  // API Base URL
  const API_BASE_URL = 'https://git-sts-web-deep.onrender.com/api/auth';

  useEffect(() => {
    if (token) {
      try {
        // Decode the token to get user info
        const userData = JSON.parse(atob(token));
        setUser(userData);
      } catch (error) {
        console.error('Invalid token:', error);
        localStorage.removeItem('token');
        setToken(null);
      }
    }
    setLoading(false);
  }, [token]);

const register = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: userData.username,
        password: userData.password,
        email: userData.identifier,   // FIX: identifier ko email ki tarah bhej rahe hain
        phoneNumber: userData.mobile,
        roleId: 2 // Default role ID for customers
      }),
    });

    const data = await response.json();

    if (data.success) {
      // After successful registration, automatically login
      const loginResult = await login({
        loginId: userData.identifier,   // FIX: ab identifier bhejenge
        password: userData.password
      });
      
      return loginResult;
    } else {
      return { success: false, error: data.message };
    }
  } catch (error) {
    return { success: false, error: 'Network error. Please try again.' };
  }
};

// AuthContext.js mein login function ko update karo
const login = async (credentials) => {
  try {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        loginId: credentials.loginId,
        password: credentials.password
      }),
    });

    const data = await response.json();

    if (data.success) {
      // Create user data with ID
      const userData = {
        id: data.user?.id || Date.now(),
        username: credentials.loginId,
        email: credentials.loginId
      };
      
      setUser(userData);
      
      // Create a token that includes user ID
      const fakeToken = btoa(JSON.stringify(userData));
      setToken(fakeToken);
      localStorage.setItem('token', fakeToken);
      
      return { success: true, user: userData };
    } else {
      return { success: false, error: data.message };
    }
  } catch (error) {
    return { success: false, error: 'Network error. Please try again.' };
  }
};

  const forgotPassword = async (identifier) => {
    try {
      const response = await fetch(`${API_BASE_URL}/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ identifier }),
      });

      const data = await response.json();
      return { success: data.success, message: data.message };
    } catch (error) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const resetPassword = async (resetData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          identifier: resetData.identifier,
          otp: resetData.otp,
          newPassword: resetData.newPassword,
          confirmPassword: resetData.confirmPassword
        }),
      });

      const data = await response.json();
      return { success: data.success, message: data.message };
    } catch (error) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    // Don't clear cart here - it's now user-specific
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      register,
      login,
      forgotPassword,
      resetPassword,
      logout,
      loading,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};