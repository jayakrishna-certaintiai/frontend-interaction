import React, { useState } from "react";
import "./login.css";
import SignIn from "../../components/Common/SignIn";
import { CompanyLogo } from "../../constants/Baseurl";
import NameLogo from "../../assets/login-certainti.png";
import ForgotPassword from "./ForgotPassword";
import R_and_D_logo from "../../assets/r&d-credits.png";
import defaultCompanyLogo from "../../assets/artificial-intelligence.png";
const Login = (page) => {

  return (
    <div className="login">
      <div
        style={{
          width: "70%",
          height: "70%",
          // backgroundColor: "#fff",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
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
              src={CompanyLogo || defaultCompanyLogo}
              alt="logo"
              width={"300rem"}
              // height={"100px"}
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
            <img src={R_and_D_logo} alt="header" height="15rem"/>           
            <p
              style={{
                marginRight: "0.3rem",
                color: "#9F9F9F",
                fontSize: "1rem",
                fontWeight: 500,
                marginTop: "0.5rem",
                marginLeft: "0.3rem",
                marginBottom: "0.3rem"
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
          {page.page == "signIn" && <SignIn />}
          {page.page == "forgotPass" && <ForgotPassword />}
        </div>
      </div>
    </div>
  );
};

export default Login;
