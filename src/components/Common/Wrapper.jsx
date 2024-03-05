import React, { useContext } from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import FloatingNotifications from "./FloatingNotifications";
import { NotificationContext } from "../../context/NotificationContext";
import { AuthContext } from "../../context/AuthProvider";

function Wrapper() {
  const { alerts, isNotificationVisible } = useContext(NotificationContext);
  const location = useLocation();
  const { authState } = useContext(AuthContext);

  if (!(authState?.isLoggedIn)) {
    return <Navigate to="/login" />;
  }
  // if (!(authState?.isResetPassword)) {
  //   return <Navigate to="/" />;
  // }
  return (
    <>
      <Header />
      <Navbar />
      {isNotificationVisible && location.pathname !== "/" && (
        <FloatingNotifications tasks={alerts} />
      )}
      <div>
        <Outlet />
      </div>
    </>
  );
}

export default Wrapper;
