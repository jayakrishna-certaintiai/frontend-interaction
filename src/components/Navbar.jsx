import React, { useState } from 'react';
import { AppBar, Toolbar, Button } from '@mui/material';
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const Navbar = () => {
  const [selectedButton, setSelectedButton] = useState("Home");

  const buttonStyle = (buttonName) => ({
    textTransform: "capitalize",
    color: selectedButton === buttonName ? "white" : "#404040",
    fontSize: "15px",
    backgroundColor: selectedButton === buttonName ? "#03A69B" : "transparent",
    borderRadius:  "20px" ,
    "&:hover" : {backgroundColor: selectedButton === buttonName ? "#03A69B" : "transparent", }
  });

  return (
    <AppBar position="static" sx={{ backgroundColor: "white" }}>
      <Toolbar>
        {["Home", "Companies", "Projects", "Contacts", "Workflows", "Reports", "Activity", "Timesheets", "Reconciliations", "News", "Documents", "Users"].map((buttonName) => (
          <Button 
            key={buttonName}
            sx={buttonStyle(buttonName)}
            onClick={() => setSelectedButton(buttonName)}
          >
            {buttonName}
            {["Companies", "Projects", "Contacts", "Workflows", "Reports", "Timesheets", "Documents", "Users"].includes(buttonName) && (
              <KeyboardArrowDownIcon sx={{ width: "20px", height: "20px" }} />
            )}
          </Button>
        ))}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
