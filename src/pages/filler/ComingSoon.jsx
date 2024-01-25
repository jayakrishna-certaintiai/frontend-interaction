import React, {useContext} from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { NotificationContext } from "../../context/NotificationContext";

function ComingSoon() {
  const { notifData, isNotificationVisible } = useContext(NotificationContext);

  return (
    <>
      <Header />
      <Navbar />
      {isNotificationVisible && <FloatingNotifications tasks={notifData?.tasks}/>}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "70vh",
          backgroundColor: "white",
        }}
      >
        <p style={{color:"orange", fontSize:"73px", fontWeight:600}}>CoM!Ng $o0n</p>
      </div>
    </>
  );
}

export default ComingSoon;
