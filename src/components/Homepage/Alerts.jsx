import React from "react";
import Heading from "./Heading";
import { Box, Typography,List,Divider } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

function Alerts() {
  const alerts = [
    {
      content:
        "Timesheet Pending for October 2023, Project ID PR-000000049, Company Apple Inc.",
      date: "29/10/2023 12:45:34",
    },
    {
      content:
        "Reconcile uncertain hours for October 2023 Timesheet TS_Oct23, Project ID PR-000000048, Compan…",
      date: "29/10/2023 12:45:34",
    },
    {
      content: "Documents Pending for Company Onboarding of Apple Inc.",
      date: "29/10/2023 12:45:34",
    },
    {
      content: "Documents Pending for Company Onboarding of Apple Inc.",
      date: "29/10/2023 12:45:34",
    },
  ];
  return (
    <div style={{ height: "100%" }}>
      <Heading title={"Recent Alerts"} />

      <Box sx={{ overflowY: "auto", height: "calc(100% - 48px)" }}>
        <List sx={{ width: "100%" }}>
          {alerts.map((alert, index) => (
            <React.Fragment key={index}>
              <Box sx={{ px: 2, mt:1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography sx={{fontSize:"15px"}}>{alert.date}</Typography>
                  <OpenInNewIcon sx={{ ml: 1, fontSize: "18px", color: "#9F9F9F" }}/>
                </Box>
                <Typography sx={{fontSize:"15px",mt:0.5}}>
                  {alert.content}
                </Typography>
              </Box>
              {index < alerts.length - 1 && <Divider component="li" />}
            </React.Fragment>
          ))}
        </List>
      </Box>
    </div>
  );
}

export default Alerts;
