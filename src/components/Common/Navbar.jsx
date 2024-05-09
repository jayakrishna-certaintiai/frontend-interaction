import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { AppBar, Button, Toolbar, Box, Popover } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthProvider";
import {
  Help as HelpIcon,
  Logout as LogoutIcon,
  ManageAccounts as ManageAccountsIcon,
  Notifications as NotificationsIcon,
} from "@mui/icons-material";

const Navbar = () => {
  const NavbarButtons = [
    { name: "Home", isAuth: true },
    { name: "Clients", isAuth: useHasAccessToFeature("F005", "P000000003") },
    { name: "Contacts", isAuth: useHasAccessToFeature("F033", "P000000003") },
    // { name: "Portfolios", isAuth: useHasAccessToFeature("F032", "P000000003") },
    { name: "Projects", isAuth: useHasAccessToFeature("F013", "P000000003") },
    // {
    //   name: "Project-tasks",
    //   isAuth: useHasAccessToFeature("F013", "P000000003"),
    // },
    // { name: "Workflows", isAuth: false },
    // { name: "Reports", isAuth: false },
    // { name: "Activity", isAuth: useHasAccessToFeature("F023", "P000000003") },
    { name: "Timesheets", isAuth: useHasAccessToFeature("F018", "P000000003") },
    { name: "Documents", isAuth: useHasAccessToFeature("F029", "P000000003") },
    { name: "Activity", isAuth: useHasAccessToFeature("F023", "P000000003") },
    { name: "Workbench", isAuth: useHasAccessToFeature("F030", "P000000003") },
    { name: "Cases", isAuth: useHasAccessToFeature("F018", "P000000003") },
    // { name: "News", isAuth: false },
    // { name: "Documents", isAuth: useHasAccessToFeature("F029", "P000000003") },
    // { name: "Users", isAuth: true }, // Commented out as per the original array
  ];
  const [selectedButton, setSelectedButton] = useState("Home");
  const [anchorEl, setAnchorEl] = useState(null);
  const { logout } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();

  const handleBoxClick = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleLogout = () => {
    logout();
  };
  const handleNotificationClick = () => {
    navigate("/alerts");
  };
  const handleProfileSettingClick = () => {
    navigate("/profile-settings");
  };

  const isOnAlertsPage = location.pathname === "/alerts";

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
  const iconStyle2 = {
    mb: -0.5,
    width: "20px",
    height: "20px",
    color: "#404040",
  };
  const boxStyle = {
    fontSize: "13px",
    p: 1,
    "&:hover": { backgroundColor: "rgba(253, 87, 7, 0.1)" },
    cursor: "pointer",
    color: "#404040",
  };
  const keyboardArrowIconStyle = {
    width: "20px",
    height: "20px",
    marginLeft: "auto",
    display: "flex",
    marginTop: "5px",
    justifyContent: "flex-end",
    cursor: "pointer",
  };

  const iconStyle = { width: "23px", height: "23px", marginRight: "3px" };

  return (
    <AppBar position="static" sx={appStyle}>
      <Toolbar variant="dense">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            marginLeft: "-1.6rem",
            padding: "4px 5px",
          }}
        >
          <div>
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
                      // "Clients",
                      // "Projects",
                      // "Contacts",
                      // "Portfolios",
                      // "Workflows",
                      // "project-tasks",
                      // "Reports",
                      // "Timesheets",
                      // "Documents",
                      // "Cases",
                      // "Workbench",
                      // "Activity",
                      // "Users",
                    ].includes(name) && (
                      <KeyboardArrowDownIcon sx={iconStyle} />
                    )}
                  </Button>
                );
              }
              return null;
            })}
          </div>
          {/* </Toolbar> */}
          <div
            style={{ display: "flex", marginTop: "1%", marginRight: "-38px" }}
          >
            <Link
              to={isOnAlertsPage ? "#" : "/alerts"}
              style={{ textDecoration: "none" }}
            >
              <NotificationsIcon
                sx={{
                  ...iconStyle,
                  color: isOnAlertsPage ? "#00A398" : "#404040",
                }}
                onClick={handleNotificationClick}
              />
            </Link>
            <div
              style={{
                color: "#FD5707",
                fontSize: "0.9rem",
                fontWeight: "560",
                marginTop: "5px",
              }}
            >
              {localStorage.getItem("userName")}
            </div>
            <Box onClick={handleBoxClick}>
              <KeyboardArrowDownIcon sx={keyboardArrowIconStyle} />
            </Box>
            <Popover
              id={id}
              open={open}
              anchorEl={anchorEl}
              onClose={handleClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              <Box sx={{ p: 1 }}>
                <Box
                  sx={boxStyle}
                  onClick={() => {
                    handleProfileSettingClick();
                    handleClose();
                  }}
                >
                  <ManageAccountsIcon sx={iconStyle2} /> Profile Settings
                </Box>
                <Box sx={boxStyle} onClick={handleClose}>
                  <HelpIcon sx={iconStyle2} /> Walkthrough
                </Box>
                <Box
                  sx={boxStyle}
                  onClick={() => {
                    handleLogout();
                    handleClose();
                  }}
                >
                  <LogoutIcon sx={iconStyle2} /> Sign Out
                </Box>
              </Box>
            </Popover>
          </div>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
