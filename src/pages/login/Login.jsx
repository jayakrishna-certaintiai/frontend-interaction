import React from "react";
import "./login.css";
import SignIn from "../../components/Common/SignIn";
import { CompanyLogo } from "../../constants/Baseurl";
import NameLogo from "../../assets/login-certainti.png";
import ForgotPassword from "./ForgotPassword";
import R_and_D_logo from "../../assets/r&d-credits.png";
import defaultCompanyLogo from "../../assets/artificial-intelligence.png";
import BeaconRD from "../../assets/BeaconRD-removebg.png"
import { Box } from "@mui/material";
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
        <div style={{ flex: 2, display: "flex", flexDirection: "column", height: "100%", position: "relative", bottom: "-50%" }}>
          <div
            style={{
              // flex: 5,
              // display: "flex",
              // justifyContent: "flex-end",
              // justifyContent: "center",
              // alignItems: "center",
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              marginRight: "20px",
              marginBottom: "10px",
              
            }}
          >
            <Box sx={{display: "flex", alignItems: "center"}}>
            {/* <Box >
              <img
                src={CompanyLogo || defaultCompanyLogo}
                alt="logo"
                width={"200rem"}
              // height={"100px"}
              style={{marginTop: "2.5rem"}}
              />
            </Box>
            <Box >
              <img src={BeaconRD} alt="logo" width={"200rem"} style={{marginRight: "-20px"}} />
            </Box> */}
            </Box>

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
            {/* <img src={R_and_D_logo} alt="header" height="15rem" />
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
            <img src={NameLogo} alt="logo" width={"150px"} height={"35px"} /> */}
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
