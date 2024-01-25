import { Box, Button, Table, TableContainer } from "@mui/material";
import React from "react";
import PanelTableHeader from "../Timesheets/MainPanel/PanelTableHeader";
import UpdationDetails2 from "../Common/UpdationDetails2";
import AddIcon from "@mui/icons-material/Add";
import CompanyUsersTableBody from "./CompanyUsersTableBody";

const tableData = {
  columns: [
    "Name",
    "Title",
    "User Role",
    "Status",
    "Email Address",
    "Last Login Activity",
    "",
  ],
  rows: [
    {
      id: 1,
      name: "Adam Smith",
      title: "Finance Head",
      role: "Admin",
      status: "Active",
      email: "Adam.smith @apple.com",
      lastLogin: "Logged out 18/11/2023 12:34:26",
    },
  ],
};

function CompanyUsers() {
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
            New User
          </Button>
        </Box>
      </Box>
      <Box>
        <TableContainer
          sx={{
            width: "100%",
            maxWidth: "46vw",
            overflowX: "auto",
            // scrollbarWidth: "none",
            // msOverflowStyle: "none",
            // "&::-webkit-scrollbar": {
            //   display: "none",
            // },
          }}
        >
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <PanelTableHeader tableData={tableData} />
            <CompanyUsersTableBody filledRows={tableData.rows} />
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default CompanyUsers;
