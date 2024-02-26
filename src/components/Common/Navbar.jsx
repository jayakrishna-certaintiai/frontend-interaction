import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { AppBar, Button, Toolbar } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
// import { AuthContext } from "../../context/AuthProvider";

const Navbar = () => {
  const [selectedButton, setSelectedButton] = useState("Home");
  const location = useLocation();
  // const { authState } = useContext(AuthContext);
  // console.log("rolesInfo", authState?.rolesInfo);
  useEffect(() => {
    const path = location.pathname.split("/")[1];
    const buttonName = path.charAt(0).toUpperCase() + path.slice(1);
    setSelectedButton(buttonName || "Home");
  }, [location]);

  const buttonStyle = (buttonName) => ({
    textTransform: "capitalize",
    color: "#404040",
    fontSize: "0.82rem",
    fontWeight: "500",
    px: 1.5,
    mr: "2px",
    minHeight: "48px",
    borderBottom: selectedButton === buttonName ? "3px solid #00A398" : "none",
    backgroundColor:
      selectedButton === buttonName ? "#00A3981A" : "transparent",
    borderRadius: "0px",
    "&:hover": {
      backgroundColor: "#03A69B1A",
      borderBottom: "3px solid #00A398",
    },
  });

  const appStyle = {
    backgroundColor: "white",
    boxShadow: "0px 3px 6px #0000001F",
  };

  const iconStyle = { width: "20px", height: "20px" };

  return (
    <AppBar position="static" sx={appStyle}>
      <Toolbar variant="dense">
        {[
          "Home",
          "Clients",
          "Contacts",
          "Portfolios",
          "Projects",
          "Workflows",
          "Reports",
          "Activity",
          "Timesheets",
          "Workbench",
          "News",
          "Documents",
          // "Users",
        ].map((buttonName, index) => (
          <Button
            key={buttonName}
            sx={buttonStyle(buttonName)}
            component={Link}
            to={buttonName === "Home" ? "/" : `/${buttonName.toLowerCase()}`}
            onClick={() => setSelectedButton(buttonName)}
          >
            {buttonName}
            {[
              "Companies",
              "Projects",
              "Contacts",
              "Portfolios",
              "Workflows",
              "Reports",
              "Timesheets",
              "Documents",
              // "Users",
            ].includes(buttonName) && <KeyboardArrowDownIcon sx={iconStyle} />}
          </Button>
        ))}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
