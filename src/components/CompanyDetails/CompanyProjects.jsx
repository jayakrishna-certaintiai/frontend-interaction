import React, { useState } from "react";
import { Box, Button, Table, TableContainer } from "@mui/material";
import UpdationDetails2 from "../Common/UpdationDetails2";
import AddIcon from "@mui/icons-material/Add";
import MiniTableHeader from "../Common/MiniTableHeader";
import CompanyProjectsTableBody from "./CompanyProjectsTableBody";
import ProjectModal from "../Projects/ProjectModal";

const tableData = {
  columns: [
    "Project Name",
    "Project ID",
    "Portfolio",
    "Accounting Year",
    "Description",
    "Project Manager",
    "Total Expense",
    "R&D Expense",
  ],
  rows: [
    {
      id: 1,
      projectName: "Project 1",
      projectId: "PR-000000049",
      portfolio: "Rogers",
      accYear: "2022",
      description: "CDU",
      projectManager: "Ezra Romero",
      totalExpense: "$ 15,555.00",
      rndExpense: "$ 5,149.00",
    },
  ],
};

function CompanyProjects({ data }) {
  const [modalOpen, setModalOpen] = useState(false);

  const handleModalClose = () => {
    setModalOpen(false);
  };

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
          <UpdationDetails2 items={data?.length} />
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
            onClick={() => setModalOpen(!modalOpen)}
          >
            <AddIcon style={{ fontSize: "17px", marginRight: "3px" }} />
            New Project
          </Button>
          <ProjectModal open={modalOpen} handleClose={handleModalClose} />
        </Box>
      </Box>
      <Box>
        <TableContainer
          sx={{
            width: "100%",
            maxWidth: "47vw",
            maxHeight: "52vh",
            overflow: "auto",
            // scrollbarWidth: "none",
            // msOverflowStyle: "none",
            // "&::-webkit-scrollbar": {
            //   display: "none",
            // },
          }}
        >
          <Table sx={{ minWidth: 650 }} stickyHeader aria-label="simple table">
            <MiniTableHeader tableData={tableData} />
            <CompanyProjectsTableBody filledRows={data} />
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default CompanyProjects;
