import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { AppBar, Button, Toolbar } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
// import { AuthContext } from "../../context/AuthProvider";

const Navbar = () => {
  const NavbarButtons = [
    { name: "Home", isAuth: true },
    { name: "Clients", isAuth: useHasAccessToFeature("F005", "P000000003") },
    { name: "Contacts", isAuth: useHasAccessToFeature("F033", "P000000003") },
    { name: "Portfolios", isAuth: useHasAccessToFeature("F032", "P000000003") },
    { name: "Projects", isAuth: useHasAccessToFeature("F013", "P000000003") },
    { name: "Workflows", isAuth: false },
    { name: "Reports", isAuth: false },
    { name: "Activity", isAuth: useHasAccessToFeature("F023", "P000000003") },
    { name: "Timesheets", isAuth: useHasAccessToFeature("F018", "P000000003") },
    { name: "Workbench", isAuth: useHasAccessToFeature("F030", "P000000003") },
    { name: "Cases", isAuth: useHasAccessToFeature("F018", "P000000003") },
    { name: "News", isAuth: false },
    { name: "Documents", isAuth: useHasAccessToFeature("F029", "P000000003") },
    // { name: "Users", isAuth: true }, // Commented out as per the original array
  ];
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
        {NavbarButtons.map(({ name, isAuth }) => {
          if (isAuth) {
            return (
              <Button
                key={name}
                sx={buttonStyle(name)}
                component={Link}
                to={name === "Home" ? "/" : `/${name.toLowerCase()}`}
                onClick={() => setSelectedButton(name)}
              >
                {name}
                {[
                  "Clients",
                  "Projects",
                  "Contacts",
                  "Portfolios",
                  "Workflows",
                  "Reports",
                  "Timesheets",
                  "Documents",
                  "Cases",
                  "Workbench",
                  "Activity",
                  // "Users",
                ].includes(name) && <KeyboardArrowDownIcon sx={iconStyle} />}
              </Button>
            );
          }
          return null;
        })}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
