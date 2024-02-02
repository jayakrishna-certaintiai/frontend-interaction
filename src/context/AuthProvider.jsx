import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    isLoggedIn: false,
    userInfo: null,
    tokens: null,
    rolesInfo: null,
  });

  const login = ({ rolesInfo, userInfo, tokens }) => {
    setAuthState({
      isLoggedIn: true,
      userInfo,
      tokens,
      rolesInfo,
    });
    // Optionally, store userInfo, tokens, and rolesInfo in localStorage or sessionStorage
  };

  const logout = () => {
    setAuthState({
      isLoggedIn: false,
      userInfo: null,
      tokens: null,
      rolesInfo: null,
    });
    // Optionally, clear userInfo, tokens, and rolesInfo from localStorage or sessionStorage
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
