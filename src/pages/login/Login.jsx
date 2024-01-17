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
           <img src="https://res.cloudinary.com/db84fd6qo/image/upload/v1704948376/certainti_gqvq2g.png" alt="logo" width={"250px"} height={"60px"} />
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
