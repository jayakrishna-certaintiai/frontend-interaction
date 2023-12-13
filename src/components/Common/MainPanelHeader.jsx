import React, {useState} from "react";
import { Toolbar, Button } from "@mui/material";

function MainPanelHeader({arr, first}) {
  const [selectedButton, setSelectedButton] = useState(first);

  const buttonStyle = (buttonName) => ({
    textTransform: "capitalize",
    color: selectedButton === buttonName ? "white" : "#404040",
    fontSize: "11px",
    backgroundColor: selectedButton === buttonName ? "#03A69B" : "transparent",
    px:"4px",
    fontWeight: 600,
    borderRadius:  "20px" ,
    "&:hover" : {backgroundColor: selectedButton === buttonName ? "#03A69B" : "transparent", }
  });
  
  return (
    <>
      <Toolbar sx={{ flexWrap: "wrap" }}>
        {arr.map((buttonName) => (
          <Button
            key={buttonName}
            sx={buttonStyle(buttonName)}
            onClick={() => setSelectedButton(buttonName)}
          >
            {buttonName}
          </Button>
        ))}
      </Toolbar>
    </>
  );
}

export default MainPanelHeader;
