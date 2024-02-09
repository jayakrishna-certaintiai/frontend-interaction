import React, { useContext } from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import FloatingNotifications from "./FloatingNotifications";
import { NotificationContext } from "../../context/NotificationContext";
import { AuthContext } from "../../context/AuthProvider";

function Wrapper() {
  const { notifData, isNotificationVisible } = useContext(NotificationContext);
  const location = useLocation();
  const { authState } = useContext(AuthContext);

  if (!(authState?.isLoggedIn)) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <Header />
      <Navbar />
      {isNotificationVisible && location.pathname !== "/" && (
        <FloatingNotifications tasks={notifData?.tasks} />
      )}
      <div>
        <Outlet />
      </div>
    </>
  );
}

export default Wrapper;
