import React, { useContext } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthContext } from "../../context/AuthProvider";
import { NotificationContext } from "../../context/NotificationContext";
import FloatingNotifications from "./FloatingNotifications";
import Header from "./Header";
import Navbar from "./Navbar";

function Wrapper() {
  const { alerts, isNotificationVisible } = useContext(NotificationContext);
  const location = useLocation();
  const { authState } = useAuthContext();

  if (!authState?.isLoggedIn) {
    return <Navigate to="/login" />;
  }
  // console.log(authState.userInfo.isPassResetRequired);
  // if (authState.userInfo.isPassResetRequired) {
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
