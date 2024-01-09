import React from "react";
import { Box, Button, Table, TableContainer } from "@mui/material";
import UpdationDetails2 from "../Common/UpdationDetails2";
import AddIcon from "@mui/icons-material/Add";
import MiniTableHeader from "../Common/MiniTableHeader";
import ContactsTableBody from "./ContactsTableBody";
// import TeamTableBody from "./TeamTableBody";

const tableData = {
  columns: [
    "Project ID",
    "Title",
    "Role",
    "",
  ],
  rows: [
    {
      id: 1,
      projectId: "PR-000000049",
      title: "Finance Head",
      role: "Finance Head",
    },
    {
      id: 2,
      projectId: "PR-000000048",
      title: "Finance Head",
      role: "Finance Head",
    },
  ],
};

function ProjectsTab() {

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
          <UpdationDetails2 items={4} />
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
            Assign
          </Button>
        </Box>
      </Box>
      <Box>
        <TableContainer
          sx={{
            width: "100%",
            
          }}
        >
          <Table aria-label="simple table">
            <MiniTableHeader tableData={tableData} />
            <ContactsTableBody filledRows={tableData.rows}/>
            {/* <TeamTableBody filledRows={data} /> */}
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default ProjectsTab;
