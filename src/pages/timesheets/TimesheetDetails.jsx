import React from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { Box, Paper, Table, TableContainer } from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import SearchboxBody from "../../components/Common/SearchboxBody";
import TimesheetInfoboxHeader from "../../components/Timesheets/TimesheetInfoboxHeader";
import TimesheetInfoboxTable from "../../components/Timesheets/TimesheetsInfoboxTable";
import PanelHeader from "../../components/Timesheets/MainPanel/PanelHeader";
import PanelTableHeader from "../../components/Timesheets/MainPanel/PanelTableHeader";
import PanelTableBody from "../../components/Timesheets/MainPanel/PanelTableBody";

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
  Field0: "company",
  Field1: "timesheetName",
  Field2: "month",
  Field3: "projectID",
};

const info = [
  {
    month: "Oct 2023",
    project: "PR-000000049",
    company: "Apple Inc.",
    projectManager: "Ezra Romero",
    uploadedOn: "29/11/2023 12:35:12",
    uploadedBy: "Ezra Romero",
  },
  // ... you can add more data objects here
];

const tableData = {
  columns: [
    "Task Date",
    "Task ID",
    "Task Description",
    "Employee",
    "R&D Classification",
    "Hourly Rate",
    "Task Effort",
    "Total Expense",
    "R&D Expense",
  ],
  rows: [
    {
      id: 1,
      companyName: "Apple Inc.",
      projects: 12,
      companySite: "California",
      billingState: "California",
      type: "Parent",
      spoc: "Adam Smith",
      phone: "(336) 222-7000",
      mail: "adam.smith@apple.com",
    },
    {
      id: 2,
      companyName: "Burlington Textiles Corp of America",
      projects: 8,
      companySite: "Texas",
      billingState: "Texas",
      type: "Direct",
      spoc: "Trisha Col",
      phone: "(632) 782-2619",
      mail: "col.trisha@btca.com",
    },
    // ...add more rows as needed
  ],
};

function TimesheetDetails() {
  const filledRows = [
    ...tableData.rows,
    ...Array(10 - tableData.rows.length).fill({}),
  ];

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
          <SearchboxHeader type={"All Timesheets"} />
          <SearchboxBody data={data} fieldMapping={fieldMapping} />
        </Paper>
        <Box sx={{ flex: 3, display: "flex", flexDirection: "column" }}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <TimesheetInfoboxHeader head={"TS_Oct23"} />
            <TimesheetInfoboxTable info={info} />
          </Paper>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <PanelHeader />
            <TableContainer>
              <Table sx={{ width: "100%", borderTop: "1px solid gray" }}>
                <PanelTableHeader tableData={tableData} />
                <PanelTableBody filledRows={filledRows} />
              </Table>
            </TableContainer>
          </Paper>
        </Box>
      </Box>
    </>
  );
}

export default TimesheetDetails;
