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
          height: "100vh",
          backgroundColor: "black",
        }}
      >
        <img
          src="https://res.cloudinary.com/db84fd6qo/image/upload/v1705494439/Red_and_Orange_Abstract_Rocket_Launching_Logo_1_1_hcyhdh.png"
          alt="Launching Soon"
          width={"600px"}
        />
      </div>
    </>
  );
}

export default ComingSoon;
