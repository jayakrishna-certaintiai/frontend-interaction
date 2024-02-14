import React, { useState, useEffect } from "react";
import TableIntro from "../../components/Common/TableIntro";
import { Table, TableContainer, Paper } from "@mui/material";
import TableHeader from "../../components/Common/TableHeader";
import TimesheetTableBody from "../../components/Timesheets/TimesheetTableBody";
import ModalForm from "../../components/Timesheets/ModalForm";
import axios from "axios";
import CustomPagination from "../../components/Common/CustomPagination";
import { BaseURL } from "../../constants/Baseurl";
import { updateTimeDifference } from "../../utils/helper/UpdateTimeDifference";
// import { AuthContext } from "../../context/AuthProvider";

const tableData = {
  columns: [
    "Timesheet Name",
    "Month",
    // "Project",
    "Client",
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
  ],
};

function Timesheets() {
  const [modalOpen, setModalOpen] = useState(false);
  const [timesheetData, setTimesheetData] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [clientsData, setClientsData] = useState(null);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  // const { authState } = useContext(AuthContext);

  const totalPages = Math.ceil(filteredRows?.length / itemsPerPage);

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1);
  };

  const currentData = filteredRows?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const placeholderRow = {};
  while (currentData?.length < itemsPerPage) {
    currentData.push(placeholderRow);
  }

  const handleUploadClick = () => {
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const handleFormSubmit = async (formData) => {
    const apiUrl = `${BaseURL}/api/v1/timesheets/001/A01/timesheet-upload`;
    const data = {
      companyId: formData.company,
      timesheet: formData.file,
      month: formData.month,
      year: formData.year,
    };

    // Create optimisticData with a similar structure to your actual data
    const optimisticData = {
      ...data,
      id: new Date().getTime(), // Temporary unique ID
    };

    try {
      // Optimistically add the new entry to your data
      setData((prevData) => [...prevData, optimisticData]);

      const response = await axios.post(apiUrl, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setTimesheetData(response.data.data);

      // Update data with the response from the server
      setData((prevData) =>
        prevData.map((item) =>
          item.id === optimisticData.id ? response.data.data : item
        )
      );

      handleModalClose();
      alert("Timesheet uploaded successfully!")
    } catch (error) {
      console.error("Error uploading timesheet:", error);

      // Revert optimistic update in case of an error
      setData((prevData) =>
        prevData.filter((item) => item.id !== optimisticData.id)
      );
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/timesheets/001/1/timesheet-logs`
        );
        // console.log(response.data.data);
        setData(response.data.data);

        const response1 = await axios.get(
          `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/get-company-list`
        );

        setClientsData(response1.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const handleSearch = (input) => {
    setSearch(input);
    console.log(timesheetData);
    // console.log(search)
  };

  useEffect(() => {
    if (data) {
      const filteredData = data?.filter(
        (task) =>
          task?.timesheetId?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.uploadedBy?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          `${task?.month} ${task?.year}`
            ?.toLowerCase()
            ?.includes(search?.toLowerCase())
        // task?.companyId?.toString()?.includes(search)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
      setCurrentPage(1);
    }
  }, [data, search]);

  useEffect(() => {
    const timeDifference = updateTimeDifference(data, "uploadedOn");
    setLatestUpdateTime(timeDifference);
  }, [data]);

  return (
    <>
      <Paper
        sx={{
          display: "flex",
          width: "98%",
          mx: "auto",
          mt: 2,
          flexDirection: "column",
          borderRadius: "20px",
          mb: 3,
          boxShadow: "0px 3px 6px #0000001F",
        }}
      >
        <TableIntro
          heading={"All Timesheets"}
          btnName={"Upload"}
          page={"timesheet"}
          totalItems={filteredRows?.length || 0}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onUploadClick={handleUploadClick}
          onSearch={handleSearch}
          latestUpdateTime={latestUpdateTime}
          items={["All Timesheets", "Recently Viewed"]}
        />
        <ModalForm
          open={modalOpen}
          handleClose={handleModalClose}
          handleSubmit={handleFormSubmit}
          type={"upload"}
          clients={clientsData}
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
            <TimesheetTableBody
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

export default Timesheets;
