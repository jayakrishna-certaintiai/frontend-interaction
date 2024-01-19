import React, { useContext, useEffect, useState } from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { Box, Paper, Table, TableContainer } from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import SearchboxBody from "../../components/Common/SearchboxBody";
import TimesheetInfoboxHeader from "../../components/Timesheets/TimesheetInfoboxHeader";
import TimesheetInfoboxTable from "../../components/Timesheets/TimesheetsInfoboxTable";
import PanelHeader from "../../components/Timesheets/MainPanel/PanelHeader";
import PanelTableHeader from "../../components/Timesheets/MainPanel/PanelTableHeader";
import PanelTableBody from "../../components/Timesheets/MainPanel/PanelTableBody";
import { NotificationContext } from "../../context/NotificationContext";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";

const fieldMapping = {
  Field0: "companyId",
  Field1: "timesheetId",
  // Field2: "month",
  // Field3: "projectID",
};

const tableData = {
  columns: [
    "Task Date",
    "Task ID",
    "Project ID",
    "Task Description",
    "Employee",
    "R&D Classification",
    "Hourly Rate",
    "Task Effort",
    "Total Expense",
    "R&D Expense",
  ],
  rows: [
    {
      id: 1,
      taskDate: "12/10/2023",
      taskID: "43568",
      taskDesc: "Task Description",
      employee: "Ezra Romero",
      rndClassification: "R&D",
      hourlyRate: "$ 70.00",
      taskEffort: "8.00",
      totalExpense: "$ 560.00",
      rndExpense: "$ 560.00",
    },
    {
      id: 2,
      taskDate: "18/10/2023",
      taskID: "23568",
      taskDesc: "Task Description",
      employee: "Ezra Romero",
      rndClassification: "Non R&D",
      hourlyRate: "$ 70.00",
      taskEffort: "9.00",
      totalExpense: "$ 630.00",
      rndExpense: "$ 0.00",
    },
    {
      id: 3,
      taskDate: "20/10/2023",
      taskID: "43768",
      taskDesc: "Task Description",
      employee: "Ezra Romero",
      rndClassification: "Uncertain",
      hourlyRate: "$ 70.00",
      taskEffort: "8.00",
      totalExpense: "$ 0.00",
      rndExpense: "$ 0.00",
    },
  ],
};

function TimesheetDetails() {
  const [Tsdata, setTsData] = useState(null);
  const [data, setData] = useState(null);
  const [timesheetData, setTimesheetData] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const { notifData, isNotificationVisible } = useContext(NotificationContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/timesheets/001/1/timesheet-logs`
        );
        setTsData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const handleSelectedItem = async (selectedItemData) => {
    if (selectedItemData.timesheetId !== data?.timesheetId) {
      setData(selectedItemData);
      const apiUrl = `${BaseURL}/api/v1/timesheets/001/1/${selectedItemData.timesheetId}/get-timesheet-details`;
      try {
        const response = await axios.get(apiUrl);
        setTimesheetData(response.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    }
  };

  const handleSearchInput = (input) => {
    setSearchInput(input);
  };

  const handleSearch = (input) => {
    setSearch(input);
  };

  useEffect(() => {
    if (timesheetData && timesheetData.data && timesheetData.data.tasks) {
      const filteredData = timesheetData.data.tasks.filter(
        (task) =>
          task.taskDescription
            .toLowerCase()
            .includes(searchInput.toLowerCase()) ||
          // task.employee.toLowerCase().includes(searchInput.toLowerCase()) ||
          task.taskClassification
            .toLowerCase()
            .includes(searchInput.toLowerCase()) ||
          task.taskId.toString().includes(searchInput)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
    }
    if (Tsdata) {
      const filteredData = Tsdata.filter(
        (task) =>
          task.timesheetId.toLowerCase().includes(search.toLowerCase()) ||
          task.companyId.toString().includes(search)
        // Add more conditions as needed
      );
      setFilteredData(filteredData);
    }
  }, [timesheetData, searchInput, Tsdata, search]);
  return (
    <>
      <Header />
      <Navbar />
      {isNotificationVisible && (
        <FloatingNotifications tasks={notifData?.tasks} />
      )}
      <Box
        sx={{ display: "flex", width: "95%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            flex: 1,
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <SearchboxHeader type={"All Timesheets"} onSearch={handleSearch} />
          <SearchboxBody
            data={filteredData}
            fieldMapping={fieldMapping}
            onItemSelected={handleSelectedItem}
          />
        </Paper>
        <Box
          sx={{
            flex: 3,
            display: "flex",
            flexDirection: "column",
            overflowX: "hidden",
          }}
        >
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <TimesheetInfoboxHeader head={data?.timesheetId} data={data} />
            <TimesheetInfoboxTable info={data} />
          </Paper>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <PanelHeader
              data={timesheetData?.data?.cumulativeHrsClassification}
              onSearchInput={handleSearchInput}
            />
            <TableContainer
              sx={{
                maxWidth: "100%",
                overflowX: "auto",
                scrollbarWidth: "none", // For Firefox
                msOverflowStyle: "none", // For Internet Explorer 10+
                "&::-webkit-scrollbar": {
                  display: "none", // For WebKit browsers like Chrome and Safari
                },
              }}
            >
              <Table>
                <PanelTableHeader tableData={tableData} />
                <PanelTableBody filledRows={filteredRows} />
              </Table>
            </TableContainer>
          </Paper>
        </Box>
      </Box>
    </>
  );
}

export default TimesheetDetails;
