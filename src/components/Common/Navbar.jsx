import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { AppBar, Button, Toolbar } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthProvider";

const Navbar = () => {
  const [selectedButton, setSelectedButton] = useState("Home");
  const location = useLocation();
  const { authState } = useContext(AuthContext);
  useEffect(() => {
    const path = location.pathname.split("/")[1];
    const buttonName = path.charAt(0).toUpperCase() + path.slice(1);
    setSelectedButton(buttonName || "Home");
  }, [location]);

  const buttonStyle = (buttonName) => ({
    textTransform: "capitalize",
    color: selectedButton === buttonName ? "white" : "#404040",
    fontSize: "0.82rem",
    fontWeight: "500",
    px: 1.5,
    backgroundColor: selectedButton === buttonName ? "#03A69B" : "transparent",
    borderRadius: "20px",
    "&:hover": {
      backgroundColor:
        selectedButton === buttonName ? "#03A69B" : "transparent",
    },
  });

  const appStyle = {
    backgroundColor: "white",
    boxShadow: "0px 3px 6px #0000001F",
  };

  const iconStyle = { width: "20px", height: "20px" };

  // Button list based on user role condition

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
          "Users",
          "Companies",
        ].map((buttonName, index) => (
          <Button
            key={buttonName}
            sx={buttonStyle(buttonName)}
            component={Link}
            to={buttonName === "Home" ? "/" : `/${buttonName.toLowerCase()}`}
            onClick={() => setSelectedButton(buttonName)}
            disabled={
              authState?.rolesInfo?.[0]?.role === "Finance Manager" &&
              !(buttonName === "Home" || buttonName === "Timesheets")
            }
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
              "Users",
            ].includes(buttonName) && <KeyboardArrowDownIcon sx={iconStyle} />}
          </Button>
        ))}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
