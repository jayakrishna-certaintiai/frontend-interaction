import React, { useContext, useState } from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { NotificationContext } from "../../context/NotificationContext";
import { Paper, Table, TableContainer } from "@mui/material";
import TableHeader from "../../components/Common/TableHeader";
import TableIntro from "../../components/Common/TableIntro";
import ReconciliationTableBody from "../../components/Reconciliations/ReconciliationTableBody";
import CustomPagination from "../../components/Common/CustomPagination";

const tableData = {
  columns: [
    "Reconciliation ID",
    "Revisions",
    "Timesheet",
    "Month",
    "Project",
    "Company",
    "Project Manager",
    "Non R&D Hours",
    "R&D Hours",
    "Uncertain Hours",
    "Reconciled Hours",
  ],
  rows: [
    {
      id: 1,
      reconciliationId: "WR-0007564",
      revisions: "0",
      timesheet: "TS_Oct23",
      month: "Oct 2023",
      project: "Project 1",
      company: "Apple Inc.",
      projectManager: "Ezra Romero",
      nonRnD: "1321",
      RnD: "285",
      uncertainHrs: "26",
      reconciledHrs: "0",
    },
  ],
};

function Reconciliations() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);

  const { notifData, isNotificationVisible } = useContext(NotificationContext);

  const totalPages = Math.ceil(tableData?.rows?.length / itemsPerPage);

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1);
  };

  const currentData = tableData?.rows?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const placeholderRow = {};
  while (currentData?.length < itemsPerPage) {
    currentData.push(placeholderRow);
  }

  return (
    <>
      <Header />
      <Navbar />
      {isNotificationVisible && (
        <FloatingNotifications tasks={notifData?.tasks} />
      )}
      <Paper
        sx={{
          display: "flex",
          width: "95%",
          mx: "auto",
          mt: 3,
          flexDirection: "column",
          borderRadius: "20px",
          mb: 3,
        }}
      >
        <TableIntro
          heading={"Open Reconciliations"}
          page={"reconciliation"}
          totalItems={tableData?.rows?.length || 0}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          // onUploadClick={handleUploadClick}
          // onSearch={handleSearch}
        />
        <TableContainer
          // sx={{
          //   scrollbarWidth: "none",
          //   msOverflowStyle: "none",
          //   "&::-webkit-scrollbar": {
          //     display: "none",
          //   },
          // }}
        >
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHeader tableData={tableData} />
            <ReconciliationTableBody
              data={currentData}
              currentPage={currentPage}
              itemsPerPage={itemsPerPage}
            />
          </Table>
        </TableContainer>
        <CustomPagination
          currentPage={currentPage}
          totalPages={totalPages}
          changePage={handleChangePage}
          changeItemsPerPage={handleChangeItemsPerPage}
          minRows={20}
        />
      </Paper>
    </>
  );
}

export default Reconciliations;
