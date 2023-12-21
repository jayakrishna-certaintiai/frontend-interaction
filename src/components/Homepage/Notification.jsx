import React, { useState } from "react";
import { Box } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const boxStyle = {
  mt: 2,
  whiteSpace: "pre",
  backgroundColor: "rgba(253, 87, 7, 0.1)",
  color: "#404040",
  fontSize: "17px",
  p: 1,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};
const spanStyle = { display: "flex", alignItems: "center" };
const iconStyle = {
  backgroundColor: "#FD5707",
  borderRadius: "50%",
  color: "white",
};

function Notification({ tasks }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % tasks.length);
  };

  const handlePrevious = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + tasks.length) % tasks.length
    );
  };

  return (
    <div>
      <Box sx={boxStyle}>
        {tasks?.[currentIndex]?.timestamp} {tasks?.[currentIndex]?.task}
        <span style={spanStyle}>
          <ChevronLeftIcon
            sx={iconStyle}
            onClick={handlePrevious}
            style={{ cursor: "pointer", marginRight:"5px" }}
          />
          {currentIndex + 1} of {tasks?.length}
          <ChevronRightIcon
            sx={iconStyle}
            onClick={handleNext}
            style={{ cursor: "pointer", marginLeft:"5px" }}
          />
        </span>
      </Box>
    </div>
  );
}

export default Notification;
