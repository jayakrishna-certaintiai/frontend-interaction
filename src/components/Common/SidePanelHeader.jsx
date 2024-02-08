import React, { useState } from "react";
import { Toolbar, Button } from "@mui/material";

function SidePanelHeader() {
  const [selectedButton, setSelectedButton] = useState("Alerts");

  const buttonStyle = (buttonName) => ({
    textTransform: "capitalize",
    color: selectedButton === buttonName ? "white" : "#404040",
    fontSize: "11px",
    backgroundColor: selectedButton === buttonName ? "#03A69B" : "transparent",
    px: "4px",
    fontWeight: 600,
    borderRadius: "20px",
    "&:hover": {
      backgroundColor:
        selectedButton === buttonName ? "#03A69B" : "transparent",
    },
  });

  return (
    <>
      <Toolbar variant="dense">
        {["Alerts", "Activity", "Notes", "History"].map((buttonName) => (
          <Button
            key={buttonName}
            sx={buttonStyle(buttonName)}
            onClick={() => setSelectedButton(buttonName)}
          >
            {buttonName}
          </Button>
        ))}
      </Toolbar>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "50vh",
          backgroundColor: "white",
        }}
      >
        <p style={{ color: "orange", fontSize: "34px", fontWeight: 600 }}>
          CoM!Ng $o0n
        </p>
      </div>
    </>
  );
}

export default SidePanelHeader;
