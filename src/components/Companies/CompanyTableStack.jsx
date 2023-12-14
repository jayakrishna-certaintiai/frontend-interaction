import React from "react";
import { Table, TableContainer } from "@mui/material";
import TableIntro from "../Common/TableIntro";
import TableHeader from "../Common/TableHeader";
import CompanyTableBody from "./CompanyTableBody";
import PaginateTable from "../Common/PaginateTable";

const tableData = {
  columns: [
    "Company Name",
    "Projects",
    "Company Site",
    "Billing State/Province",
    "Type",
    "SPOC",
    "Phone",
    "Mail",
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

function CompanyTableStack() {
  const filledRows = [
    ...tableData.rows,
    ...Array(10 - tableData.rows.length).fill({}),
  ];

  return (
    <>
      <TableIntro heading={"All Companies"} btnName={"New Company"} page={"company"}/>
      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHeader tableData={tableData} />
          <CompanyTableBody filledRows={filledRows} />
        </Table>
      </TableContainer>
      <PaginateTable />
    </>
  );
}

export default CompanyTableStack;
