import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthProvider';

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();
  console.log('ProtectedRoute - isLoggedIn:', isLoggedIn);

  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
