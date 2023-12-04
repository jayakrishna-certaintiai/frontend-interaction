import React from "react";
import { Box } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

function Notification() {
  return (
    <div>
      <Box
        sx={{
          mt: 2,
          whiteSpace: "pre",
          backgroundColor: "rgba(253, 87, 7, 0.1)",
          color: "#404040",
          fontSize: "17px",
          p: 1,
          display: "flex", justifyContent:"space-between", alignItems: "center"
        }}
      >
        18/11/2023 14:23:51{"    "}November 2023 timesheet for project ID
        PR-000000049 pending.    
        <span style={{ display: 'flex', alignItems: 'center' }}><ChevronLeftIcon sx={{backgroundColor:"#FD5707", borderRadius:"50%", color:"white"}}/>  1 of 14  <ChevronRightIcon sx={{backgroundColor:"#FD5707", borderRadius:"50%", color:"white"}}/></span>
      </Box>
      
    </div>
  );
}

export default Notification;
