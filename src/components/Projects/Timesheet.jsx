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
    "No. of Uploads",
    "R&D Hours",
    "R&D Expense",
    "Uncertain Hours",
    "Reconciled Hours",
    "",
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

function Timesheet() {
  const filledRows = [
    ...tableData.rows,
    ...Array(10 - tableData.rows.length).fill({}),
  ];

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
        <UpdationDetails2 items={12} />
      </Box>
      <Box>
        <TableContainer
          sx={{
            width: "100%",
            maxWidth: "46vw",
            overflowX: "auto",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <PanelTableHeader tableData={tableData} />
            <MiniTimesheetTableBody filledRows={filledRows} />
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default Timesheet;
