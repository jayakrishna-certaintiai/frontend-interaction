import React, { useState } from "react";
// import Input from "@mui/material/Input";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import { Box, InputBase, Paper } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import HelpIcon from '@mui/icons-material/Help';
import LogoutIcon from '@mui/icons-material/Logout';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';

function Header() {
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  const handleBoxClick = () => {
    setDropdownVisible(!isDropdownVisible);
  };

  return (
    <>
    <div style={{ display: "flex", alignItems: "center", padding: "8px", borderBottom: "1px solid rgba(159, 159, 159, 0.2)" , backgroundColor: "white"}}>
      <div style={{ flex: 1, textAlign: "center" }}>
        <img src="assets/certainti.PNG" alt="header" />
      </div>
      <div style={{ flex: 3, textAlign: "center" }}>
        <InputBase
          type="text"
          placeholder="Search..."
          startAdornment={
            <InputAdornment position="start">
              <SearchIcon
                sx={{
                  color: "#9F9F9F",
                  ml: "3px",
                  mr: "-3px",
                  width: "20px",
                  height: "20px",
                }}
              />
            </InputAdornment>
          }
          sx={{
            borderRadius: "20px",
            width: "60%",
            height: "40px",
            border: "1px solid #9F9F9F",
          }}
        />
      </div>
      <div
        style={{
          flex: 1,
          textAlign: "center",
          display: "flex",
          justifyContent: "flex-end",
          gap: "10px",
        }}
      >
        <NotificationsIcon sx={{ "&:hover": { color: "#FD5707" }, cursor:"pointer" }} />
        <SettingsIcon sx={{ "&:hover": { color: "#FD5707" } , cursor:"pointer"}} />
        <Box sx={{ "&:hover": { color: "#FD5707" } , cursor:"pointer"}} onClick={handleBoxClick}>
          <AccountCircleIcon />
          <KeyboardArrowDownIcon
            sx={{ width: "20px", height: "20px", ml: "-1px", mb: "2px" }}
          />
        </Box>
      </div>
      
    </div>
    {isDropdownVisible && (
        <Paper sx={{position: 'absolute', top: 50, right: 20, width: '200px',height:"130px", display: 'flex', flexDirection: 'column', zIndex: 999, backgroundColor:"white", margin:"auto", p:1, justifyContent:"space-between",}}>        
            <Box sx={{fontSize:"17px",p:1,"&:hover": { backgroundColor: "rgba(253, 87, 7, 0.1)" }, cursor:"pointer"}}><ManageAccountsIcon sx={{mb:-0.5, width:"20px", height:"20px",}}/> Profile Settings</Box>
            <Box sx={{fontSize:"17px",p:1,"&:hover": { backgroundColor: "rgba(253, 87, 7, 0.1)" },cursor:"pointer"}}><HelpIcon sx={{mb:-0.5, width:"20px", height:"20px"}}/> Walkthrough</Box>
            <Box sx={{fontSize:"17px",p:1,"&:hover": { backgroundColor: "rgba(253, 87, 7, 0.1)" },cursor:"pointer"}}><LogoutIcon sx={{mb:-0.5, width:"20px", height:"20px"}}/> Sign Out</Box>
        
      </Paper>
      
      )}
      </>
  );
}

export default Header;
