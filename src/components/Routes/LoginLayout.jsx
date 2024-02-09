import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../../context/AuthProvider";
 
const LoginLayout = () => {
    const { authState } = useContext(AuthContext);
 
  if (authState?.isLoggedIn) {
    return <Navigate to="/" />;
  }
 
  return <Outlet />;
};
 
export default LoginLayout;