import { Box, Table, TableContainer } from "@mui/material";
import React from "react";
import UpdationDetails2 from "../Common/UpdationDetails2";
import PanelTableHeader from "../Timesheets/MainPanel/PanelTableHeader";
import MiniTimesheetTableBody from "./MiniTimesheetTableBody";

const tableData = {
  columns: [
    "Month",
    "Status",
    "Timesheet",
    "Uploaded On",
    "Workbench ID",
    "R&D Hours",
    "R&D Expense",
    "Uncertain Hours",
    "Reconciled Hours",
  ],
  rows: [
    {
      id: 1,
      month: "Nov 2023",
      status: "Pending",
      timesheet: "",
      uploadedOn: "",
      uploads: "",
      rndHours: "",
      rndExpense: "",
      uncertainHrs: "",
      reconciledHrs: "",
    },
    {
      id: 2,
      month: "Oct 2023",
      status: "Uploaded",
      timesheet: "TS_Oct23",
      uploadedOn: "28/10/2023",
      uploads: "1",
      rndHours: "285",
      rndExpense: "$1300",
      uncertainHrs: "26",
      reconciledHrs: "0",
    },
    {
      id: 3,
      month: "Sep 2023",
      status: "Uploaded",
      timesheet: "TS_Sep23",
      uploadedOn: "29/09/2023",
      uploads: "3",
      rndHours: "456",
      rndExpense: "$1729",
      uncertainHrs: "0",
      reconciledHrs: "42",
    },
    {
      id: 4,
      month: "Aug 2023",
      status: "Uploaded",
      timesheet: "TS_Aug23",
      uploadedOn: "26/08/2023",
      uploads: "1",
      rndHours: "231",
      rndExpense: "$982",
      uncertainHrs: "0",
      reconciledHrs: "56",
    },
  ],
};

function Timesheet({ data, latestUpdateTime, modifiedBy }) {
  return (
    <>
      <Box
        sx={{
          borderTop: "1px solid #E4E4E4",
          p: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <UpdationDetails2
          items={data?.length}
          latestUpdateTime={latestUpdateTime}
          modifiedBy={modifiedBy}
        />
      </Box>
      <Box>
        <TableContainer
          sx={{
            width: "100%",
            overflowX: "auto",
            maxHeight: "50vh",
            // scrollbarWidth: "none",
            // msOverflowStyle: "none",
            // "&::-webkit-scrollbar": {
            //   display: "none",
            // },
          }}
        >
          <Table stickyHeader aria-label="simple table">
            <PanelTableHeader tableData={tableData} />
            <MiniTimesheetTableBody filledRows={data} />
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default Timesheet;
