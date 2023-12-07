import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TablePagination,
} from "@mui/material";
import TableIntro from "./TableIntro";
import TableHeader from "./TableHeader";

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

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function TableStack() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Handler for page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Handler for rows per page change
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filledRows = [
    ...tableData.rows,
    ...Array(10 - tableData.rows.length).fill({}),
  ];

  return (
    <>
      <TableIntro />
      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHeader tableData={tableData} />
          <TableBody>
            {filledRows.map((row, rowIndex) => (
              <TableRow key={rowIndex}>
                <TableCell style={cellStyle}>{row.id || ""}</TableCell>
                <TableCell style={{ ...cellLinkStyle, textAlign: "left" }}>
                  {row.companyName || ""}
                </TableCell>
                <TableCell style={cellLinkStyle}>
                  {row.projects || ""}
                </TableCell>
                <TableCell style={cellStyle}>{row.companySite || ""}</TableCell>
                <TableCell style={cellStyle}>
                  {row.billingState || ""}
                </TableCell>
                <TableCell style={cellStyle}>{row.type || ""}</TableCell>
                <TableCell style={cellLinkStyle}>{row.spoc || ""}</TableCell>
                <TableCell style={cellStyle}>{row.phone || ""}</TableCell>
                <TableCell style={cellStyle}>{row.mail || ""}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={7}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </>
  );
}

export default TableStack;
