import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthProvider';

const ProtectedRoute = ({ children }) => {
  const { authState } = useContext(AuthContext);
  console.log('ProtectedRoute - isLoggedIn:', authState?.isLoggedIn);

  return authState?.isLoggedIn ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
