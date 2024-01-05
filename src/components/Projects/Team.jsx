import React from "react";
import { Box, Button, Table, TableContainer } from "@mui/material";
import UpdationDetails2 from "../Common/UpdationDetails2";
import AddIcon from "@mui/icons-material/Add";
import MiniTableHeader from "../Common/MiniTableHeader";
import TeamTableBody from "./TeamTableBody";

const tableData = {
  columns: [
    "Name",
    "Title",
    "Role",
    "Company",
    "Status",
    "Start Date",
    "End Date",
    "Phone",
    "Email Address",
    "",
  ],
  rows: [
    {
      id: 1,
      name: "Adam Smith",
      title: "Finance Head",
      role: "Finance Head",
      company: "Apple Inc.",
      status: "Active",
      startDate: "01/01/2023",
      endDate: "-",
      phone: "(336)-222-7000",
      email: "adamsmith@apple.com",
    },
  ],
};

function Team() {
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
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <UpdationDetails2 items={12} />
          <Button
            sx={{
              textTransform: "capitalize",
              borderRadius: "20px",
              backgroundColor: "#00A398",
              color: "white",
              mr: 2,
              "&:hover": {
                backgroundColor: "#00A398",
              },
            }}
          >
            <AddIcon style={{ fontSize: "17px", marginRight: "3px" }} />
            New Team Member
          </Button>
        </Box>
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
            <MiniTableHeader tableData={tableData} />
            <TeamTableBody filledRows={filledRows} />
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default Team;
