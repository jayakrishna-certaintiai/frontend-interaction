import React, { useContext } from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import { Outlet, useLocation } from "react-router-dom";
import FloatingNotifications from "./FloatingNotifications";
import { NotificationContext } from "../../context/NotificationContext";

function Wrapper() {
  const { notifData, isNotificationVisible } = useContext(NotificationContext);
  const location = useLocation();

  return (
    <>
      <Header />
      <Navbar />
      {isNotificationVisible && location.pathname != "/" && (
        <FloatingNotifications tasks={notifData?.tasks} />
      )}
      <div>
        <Outlet />
      </div>
    </>
  );
}

export default Wrapper;
