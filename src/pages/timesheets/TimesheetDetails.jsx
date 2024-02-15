import React, { useContext, useEffect, useState } from "react";
import { Box, Paper, Table, TableContainer } from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import SearchboxBody from "../../components/Common/SearchboxBody";
import TimesheetInfoboxHeader from "../../components/Timesheets/TimesheetInfoboxHeader";
import TimesheetInfoboxTable from "../../components/Timesheets/TimesheetsInfoboxTable";
import PanelHeader from "../../components/Timesheets/MainPanel/PanelHeader";
import PanelTableHeader from "../../components/Timesheets/MainPanel/PanelTableHeader";
import PanelTableBody from "../../components/Timesheets/MainPanel/PanelTableBody";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import { updateTimeDifference } from "../../utils/helper/UpdateTimeDifference";
import { NotificationContext } from "../../context/NotificationContext";

const fieldMapping = {
  Field0: "companyName",
  Field1: "timesheetIdentifier",
  // Field2: "month",
  // Field3: "projectID",
};

const tableData = {
  columns: [
    "Task Date",
    "Project ID",
    "Task Description",
    "Employee",
    "R&D Classification",
    "Hourly Rate",
    "Task Effort",
    "Total Expense",
    "R&D Expense",
    "Created By",
    "Created Time",
    "Modified By",
    "Modified Time",
    "Task ID",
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
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");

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

  const timesheetId = data?.timesheetId;

  const handleSelectedItem = async (selectedItemData) => {
    const companyId = selectedItemData?.companyId;
    if (selectedItemData?.timesheetId !== data?.timesheetId) {
      setData(selectedItemData);
      const apiUrl = `${BaseURL}/api/v1/timesheets/001/${companyId}/${selectedItemData?.timesheetId}/get-timesheet-details?page=1&limit=2500`;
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
    if (timesheetData && timesheetData?.data && timesheetData?.data?.tasks) {
      const filteredData = timesheetData?.data?.tasks?.filter(
        (task) =>
          task?.taskDescription
            ?.toLowerCase()
            ?.includes(searchInput?.toLowerCase()) ||
          // task.employee.toLowerCase().includes(searchInput.toLowerCase()) ||
          task?.taskClassification
            ?.toLowerCase()
            ?.includes(searchInput?.toLowerCase()) ||
          task?.taskId?.toString()?.includes(searchInput)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
    }
    if (Tsdata) {
      const filteredData = Tsdata?.filter(
        (task) =>
          task?.timesheetId?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyId?.toString()?.includes(search)
        // Add more conditions as needed
      );
      setFilteredData(filteredData);
    }
  }, [timesheetData, searchInput, Tsdata, search]);

  useEffect(() => {
    const timeDifference = updateTimeDifference(Tsdata, "uploadedOn");
    setLatestUpdateTime(timeDifference);
  }, [Tsdata]);

  const { updateAlertCriteria } = useContext(NotificationContext);

  useEffect(() => {
    const pageName = "timesheet";
    const relationId = timesheetId;

    updateAlertCriteria(pageName, relationId);

    return () => updateAlertCriteria(null, null);
  }, [timesheetId]);

  return (
    <>
      <Box
        sx={{ display: "flex", width: "98%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          sx={{
            boxShadow: "0px 3px 6px #0000001F",
            display: "flex",
            // flex: 1,
            width: "23%",
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "hidden", // Set overflow to hidden for the main container
          }}
        >
          <SearchboxHeader
            type={"All Timesheets"}
            onSearch={handleSearch}
            data={Tsdata}
            latestUpdateTime={latestUpdateTime}
            items={["All Timesheets", "Recently Viewed"]}
          />
          <Box
            sx={{
              overflowY: "auto",
            }}
          >
            <SearchboxBody
              data={filteredData}
              fieldMapping={fieldMapping}
              onItemSelected={handleSelectedItem}
              page={"timesheet"}
            />
          </Box>
        </Paper>

        <Box
          sx={{
            width: "77%",
            display: "flex",
            flexDirection: "column",
            overflowX: "hidden",
          }}
        >
          <Paper
            sx={{
              boxShadow: "0px 3px 6px #0000001F",
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <TimesheetInfoboxHeader
              head={data?.timesheetIdentifier}
              data={data}
            />
            <TimesheetInfoboxTable info={data} />
          </Paper>
          <Paper
            sx={{
              boxShadow: "0px 3px 6px #0000001F",
              borderRadius: "20px 20px 3px 3px",
              mb: 3,
            }}
          >
            <PanelHeader
              data={data}
              onSearchInput={handleSearchInput}
            />
            <TableContainer sx={{ maxHeight: "60vh", overflow: "auto" }}>
              <Table stickyHeader aria-label="sticky table">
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
