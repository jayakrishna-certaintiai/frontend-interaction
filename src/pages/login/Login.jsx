import React, { useState } from "react";
import "./login.css";
import SignIn from "../../components/Common/SignIn";
import ForgetPassword from "../../components/Common/ForgetPassword";
import CertaintiLogo from "../../assets/Certainti.png";
import NameLogo from "../../assets/login-certainti.png";

const Login = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  return (
    <div className="login">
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
            <img
              src={CertaintiLogo}
              alt="logo"
              width={"300px"}
              height={"100px"}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              marginRight: "20px",
              marginBottom: "10px",
            }}
          >
            <p
              style={{
                marginRight: "7px",
                color: "#9F9F9F",
                fontSize: "13px",
                marginTop: "0.5rem",
              }}
            >
              powered by
            </p>
            <img src={NameLogo} alt="logo" width={"150px"} height={"35px"} />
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
          { 
            isLoginView ? 
              <SignIn isLoginView={isLoginView} setIsLoginView={setIsLoginView} /> : 
              <ForgetPassword isLoginView={isLoginView} setIsLoginView={setIsLoginView} /> 
          }
        </div>
      </div>
    </div>
  );
};

export default Login;
