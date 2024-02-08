import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Button } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const Navbar = () => {
  const [selectedButton, setSelectedButton] = useState("Home");
  const location = useLocation();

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
              "Users",
            ].includes(buttonName) && <KeyboardArrowDownIcon sx={iconStyle} />}
          </Button>
        ))}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
