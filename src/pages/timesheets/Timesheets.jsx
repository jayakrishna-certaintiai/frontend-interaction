import React, { useState, useEffect } from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import TableIntro from "../../components/Common/TableIntro";
import { Table, TableContainer, Paper } from "@mui/material";
import TableHeader from "../../components/Common/TableHeader";
import PaginateTable from "../../components/Common/PaginateTable";
import TimesheetTableBody from "../../components/Timesheets/TimesheetTableBody";
import ModalForm from "../../components/Timesheets/ModalForm";
import axios from "axios";

const tableData = {
  columns: [
    "Timesheet Name",
    "Month",
    "Project",
    "Company",
    "Project Manager",
    "Uploaded On",
    "Uploaded By",
    "Non R&D Hours",
    "R&D Hours",
    "Uncertain Hours",
    "Reconciled Hours",
  ],
  rows: [
    {
      id: 1,
      timesheetName: "TS_Oct23",
      month: "Oct 2023",
      project: "PR-000000049",
      company: "Apple Inc.",
      projectManager: "Ezra Romero",
      uploadedOn: "29/11/2023 12:35:12",
      uploadedBy: "Ezra Romero",
      nonRnD: "1321",
      RnD: "285",
      uncertainHrs: "0",
      reconciledHrs: "26",
    },
    // ...add more rows as needed
  ],
};

function Timesheets() {
  const [modalOpen, setModalOpen] = useState(false);
  const [timesheetData, setTimesheetData] = useState(null);
  const filledRows = [
    ...tableData.rows,
    ...Array(15 - tableData.rows.length).fill({}),
  ];

  // const BaseURL = process.env.REACT_APP_Base_URL;
  const handleUploadClick = () => {
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const handleFormSubmit = async (formData) => {
    const apiUrl = ` http://34.132.79.126:8081/api/v1/timesheets/001/A01/timesheet-upload`;
    console.log(formData);
    const data = {
      timesheet: formData.file,
      month: formData.month,
      year: formData.year,
    };
    console.log(data);
    try {
      const response = await axios.post(apiUrl, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      // console.log(response.data.data)
      setTimesheetData(response.data.data);
      handleModalClose();
    } catch (error) {
      console.error("Error uploading timesheet:", error);
      // Handle errors (e.g., display an error message)
    }
  };
  useEffect(() => {
    if (timesheetData) {
      console.log("Updated timesheetData:", timesheetData);
    }
  }, [timesheetData]);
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
          mb: 3,
        }}
      >
        <TableIntro
          heading={"All Timesheets"}
          btnName={"Upload"}
          page={"timesheet"}
          onUploadClick={handleUploadClick}
        />
        <ModalForm
          open={modalOpen}
          handleClose={handleModalClose}
          handleSubmit={handleFormSubmit}
        />
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHeader tableData={tableData} />
            <TimesheetTableBody filledRows={filledRows} />
          </Table>
        </TableContainer>
        <PaginateTable />
      </Paper>
    </>
  );
}

export default Timesheets;
