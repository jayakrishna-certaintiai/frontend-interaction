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
  rows: [
    {
      id: 1,
      projectName: "Project 1",
      projectID: "PR-000000049",
      company: "Apple Inc.",
      accounting: "2022",
      description: "Apple Inc. - Project - A…",
      projectManager: "Ezra Romero",
      totalExpense: "$15,555.00",
      rndExpense: "$5,149.00",
      rndExpenseOverride: "$0.00",
    },
  ],
};

function ProjectsTableStack() {
  const filledRows = [
    ...tableData.rows,
    ...Array(10 - tableData.rows.length).fill({}),
  ];
  return (
    <>
      <TableIntro heading={"All Projects"} btnName={"New Project"} page={"project"}/>
      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHeader tableData={tableData} />
          <ProjectsTableBody filledRows={filledRows}/>
        </Table>
      </TableContainer>
      <PaginateTable />
    </>
  );
}

export default ProjectsTableStack;
