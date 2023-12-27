import React from "react";
import { Box, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import CancelIcon from "@mui/icons-material/Cancel";

const boxStyle = {
  whiteSpace: "pre",
  backgroundColor: "rgba(253, 87, 7, 0.1)",
  color: "#404040",
  fontSize: "13px",
  p: 1,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width:"99.5%",
};
const spanStyle = { display: "flex", alignItems: "center" };
const iconStyle = {
  backgroundColor: "#FD5707",
  borderRadius: "50%",
  color: "white",
};
const cancelIconStyle = {
  color: "#FD5707",
  fontSize: "28px",
  ml: 3,
};
const openIconStyle={
  color: "#FD5707",
}
const textStyle={display:"flex", alignItems:"center"}
const smallBoxStyle={backgroundColor:"#FD5707", width:"0.5%", height:"42px",};
const mainBox={display:"flex", alignItems:"center"}


function FloatingNotifications() {
  return (
    <Box sx={mainBox}>
      <Box sx={smallBoxStyle}/>
      <Box sx={boxStyle}>
        <Typography sx={textStyle}>
          18/11/2023 14:23:51{"       "}November 2023 timesheet for project ID
          PR-000000049 pending.
          <OpenInNewIcon sx={openIconStyle}/>
        </Typography>
        <span style={spanStyle}>
          <ChevronLeftIcon sx={iconStyle} /> 1 of 14{" "}
          <ChevronRightIcon sx={iconStyle} />
          <CancelIcon sx={cancelIconStyle} />
        </span>
      </Box>
    </Box>
  );
}

export default FloatingNotifications;
