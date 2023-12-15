import React from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { Box, Paper } from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import SearchboxBody from "../../components/Common/SearchboxBody";

const data = [
    {
      id: 1,
      company: "Apple Inc.",
      projectID: "PR-000000049",
      timesheetName: "TS_Oct23",
      month: "Oct 2023",
    },
  ];

  const fieldMapping = {
    Field0: 'company', 
    Field1: 'timesheetName',
    Field2: 'month',
    Field3:'projectID'
  };

function TimesheetDetails() {
  return (
    <>
      <Header />
      <Navbar />
      <FloatingNotifications />
      <Box
        sx={{ display: "flex", width: "95%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            flex: 1,
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
          }}
        >
            <SearchboxHeader type={"All Timesheets"}/>
            <SearchboxBody data={data} fieldMapping={fieldMapping}/>
        </Paper>
      </Box>
    </>
  );
}

export default TimesheetDetails;
