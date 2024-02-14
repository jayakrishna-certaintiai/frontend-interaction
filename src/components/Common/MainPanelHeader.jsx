import React, { useState, useEffect } from "react";
import { Toolbar, Button } from "@mui/material";

function MainPanelHeader({ arr, first, onSelectedChange, page, selectedTab }) {
  const [selectedButton, setSelectedButton] = useState(selectedTab || first);

  const handleButtonClick = (buttonName) => {
    setSelectedButton(buttonName);
    onSelectedChange(buttonName); // Invoke the callback function
  };

  useEffect(() => {
    if (!selectedTab) {
      setSelectedButton(first);
    } else {
      setSelectedButton(selectedTab);
    }
  }, [selectedTab, first]);

  const buttonStyle = (buttonName) => ({
    textTransform: "capitalize",
    color: "#404040",
    fontSize: "11px",
    backgroundColor:
      selectedButton === buttonName ? "#03A69B1A" : "transparent",
    borderBottom: selectedButton === buttonName ? "3px solid #00A398" : "none",
    px: 1.5,
    mr: "2px",
    minHeight: "48px",
    fontWeight: 600,
    borderRadius: "0px",
    "&:hover": {
      backgroundColor: "#03A69B1A",
      borderBottom: "3px solid #00A398",
    },
  });

  return (
    <>
      <Toolbar
        variant="dense"
        sx={{
          // justifyContent: "space-evenly",
          // justifyContent:
          //   page === "contact-details" ||
          //   page === "reconciliation" ||
          //   page === "activity"
          //     ? "flex-start"
          //     : "space-evenly",
          // gap:
          //   page === "contact-details" ||
          //   page === "reconciliation" ||
          //   page === "activity"
          //     ? "10px"
          //     : "0px",
        }}
      >
        {arr.map((buttonName) => (
          <Button
            key={buttonName}
            sx={buttonStyle(buttonName)}
            onClick={() => handleButtonClick(buttonName)}
          >
            {buttonName}
          </Button>
        ))}
      </Toolbar>
    </>
  );
}

export default MainPanelHeader;
