import React from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import TableIntro from "../../components/Common/TableIntro";
import { Table, TableContainer, Paper } from "@mui/material";
import TableHeader from "../../components/Common/TableHeader";
import PaginateTable from "../../components/Common/PaginateTable";
import ContactsTableBody from "../../components/Contacts/ContactsTableBody";

const tableData = {
  columns: [
    "Name",
    "Title",
    "Role",
    "Company",
    "Phone",
    "Email Address",
    "R&D Expense",
    "",
  ],
  rows: [
    {
      id: 1,
      name: "Adam Smith",
      title: "Finance Head",
      role: "Finance Head",
      company: "Apple Inc.",
      phone: "(336) 222-7000",
      emailAddress: "adam.smith@apple.com",
      rndExpense: "$ 12,213.59",
    },
    // ...add more rows as needed
  ],
};

function Contacts() {
  const filledRows = [
    ...tableData.rows,
    ...Array(15 - tableData.rows.length).fill({}),
  ];

  return (
    <>
      <Header />
      <Navbar />
      <FloatingNotifications />
      <Paper
        sx={{
          display: "flex",
          width: "95%",
          mx: "auto",
          mt: 3,
          flexDirection: "column",
          borderRadius: "20px",
          mb:3
        }}
      >
        <TableIntro
          heading={"All Contacts"}
          btnName={"New Contact"}
          page={"contact"}
        />
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHeader tableData={tableData} />
            <ContactsTableBody filledRows={filledRows} />
          </Table>
        </TableContainer>
        <PaginateTable />
      </Paper>
    </>
  );
}

export default Contacts;
