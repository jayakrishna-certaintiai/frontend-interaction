import { CircularProgress, Grid } from "@mui/material";
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    isLoggedIn: false,
    userInfo: null,
    tokens: null,
    rolesInfo: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedTokens = JSON.parse(localStorage.getItem("tokens"));
    if (storedTokens && storedTokens.accessToken) {
      setAuthState((prevState) => ({
        ...prevState,
        isLoggedIn: true,
        tokens: storedTokens,
      }));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <Grid
        container
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress sx={{ color: "#FD5707" }} />
      </Grid>
    );
  }

  const login = ({ rolesInfo, userInfo, tokens }) => {
    localStorage.setItem("tokens", JSON.stringify(tokens));
    setAuthState({
      isLoggedIn: true,
      userInfo,
      tokens,
      rolesInfo,
    });

    setTimeout(() => {
      logout(); 
    }, 3600000);
  };

  const logout = () => {
    localStorage.removeItem("tokens");
    setAuthState({
      isLoggedIn: false,
      userInfo: null,
      tokens: null,
      rolesInfo: null,
    });
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
