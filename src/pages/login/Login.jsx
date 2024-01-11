import React from "react";
import "./login.css";
import SignIn from "../../components/Common/SignIn";

const Login = () => {
  return (
    <div className="login" >
      <div
        style={{
          width: "60%",
          height: "60%",
          backgroundColor: "#fff",
          display: "flex",
          boxShadow: "0px 0px 12px #0000003D",
          borderRadius: "10px",
        }}
      >
        <div style={{ flex: 2, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              flex: 9,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
           <img src="https://drive.google.com/uc?id=1VHLo8k2-m76jOhGDoHZ-YfrcFciyqcZW" alt="logo" width={"350px"} height={"80px"} />
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderLeft: "1px solid #E4E4E4",
            padding: "20px",
          }}
        >
         <SignIn/> 
        </div>
      </div>
    </div>
  );
};

export default Login;
