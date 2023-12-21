import React from "react";
import { Table, TableContainer } from "@mui/material";
import TableIntro from "../Common/TableIntro";
import TableHeader from "../Common/TableHeader";
import PaginateTable from "../Common/PaginateTable";
import ProjectsTableBody from "./ProjectsTableBody";

const tableData = {
  columns: [
    "Project Name",
    "Project ID",
    "Company",
    "Accounting",
    "Description",
    "Project Manager",
    "Total Expense",
    "R&D Expense",
    "R&D Expense Override",
  ],
};

function ProjectsTableStack({data}) {

  return (
    <>
      <TableIntro heading={"All Projects"} btnName={"New Project"} page={"project"}/>
      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHeader tableData={tableData} />
          <ProjectsTableBody data={data}/>
        </Table>
      </TableContainer>
      <PaginateTable />
    </>
  );
}

export default ProjectsTableStack;
