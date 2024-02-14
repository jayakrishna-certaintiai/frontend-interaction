import { CircularProgress, Grid } from "@mui/material";
import React, { createContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    isLoggedIn: false,
    userInfo: null,
    tokens: null,
    rolesInfo: null,
  });
  const [loading, setLoading] = useState(true);
  const [clientIds, setClientIds] = useState([]);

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

  useEffect(() => {
    if (authState?.rolesInfo) {
      const ids = authState?.rolesInfo?.map((role) => role?.companyId);
      setClientIds(ids);
    }
  }, [authState?.rolesInfo]);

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

  const login = () => {
    setTimeout(() => {
      logout();
    }, 3600000);
  };

  const logout = () => {
    localStorage.removeItem("tokens");
    localStorage.removeItem("role");
    localStorage.removeItem("userid");
    setAuthState({
      isLoggedIn: false,
      userInfo: null,
      tokens: null,
      rolesInfo: null,
    });
  };

  return (
    <AuthContext.Provider value={{ authState, setAuthState, login, logout, clientIds }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
