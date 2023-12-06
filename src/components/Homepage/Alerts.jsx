import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { Box, Divider, List, Typography } from "@mui/material";
import React from "react";
import Heading from "./Heading";

const containerStyle = { height: "100%" };
const boxStyle = { overflowY: "auto", height: "calc(100% - 48px)" };
const listStyle = { width: "100%" };
const listItemBoxStyle = { px: 2, mt: 1 };
const dateIconBoxStyle = { display: "flex", justifyContent: "space-between" };
const dateTextStyle = { fontSize: "15px" };
const iconStyle = { ml: 1, fontSize: "18px", color: "#9F9F9F" };
const contentTextStyle = { fontSize: "15px", mt: 0.5 };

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
    <div style={containerStyle}>
      <Heading title={"Recent Alerts"} />
      <Box sx={boxStyle}>
        <List sx={listStyle}>
          {alerts.map((alert, index) => (
            <React.Fragment key={index}>
              <Box sx={listItemBoxStyle}>
                <Box sx={dateIconBoxStyle}>
                  <Typography sx={dateTextStyle}>{alert.date}</Typography>
                  <OpenInNewIcon sx={iconStyle}/>
                </Box>
                <Typography sx={contentTextStyle}>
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
