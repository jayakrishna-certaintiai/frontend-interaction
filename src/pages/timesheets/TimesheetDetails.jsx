import React, {useContext, useEffect, useState} from "react";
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

const info = [
  {
    month: "Oct 2023",
    project: "PR-000000049",
    company: "Apple Inc.",
    projectManager: "Ezra Romero",
    uploadedOn: "29/11/2023 12:35:12",
    uploadedBy: "Ezra Romero",
  },
  // ... you can add more data objects here
];

const tableData = {
  columns: [
    "Task Date",
    "Task ID",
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
      rndExpense:"$ 560.00"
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
      rndExpense:"$ 0.00"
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
      rndExpense:"$ 0.00"
    },
    
  ],
};

function TimesheetDetails() {
  const [Tsdata, setTsData] = useState(null);

  const filledRows = [
    ...tableData.rows,
    ...Array(10 - tableData.rows.length).fill({}),
  ];

  const { notifData } = useContext(NotificationContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/timesheets/001/1/timesheet-logs`
        );
        console.log(response.data.data);
        setTsData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  // console.log("data: " ,Tsdata);

  return (
    <>
      <Header />
      <Navbar />
      <FloatingNotifications tasks={notifData?.tasks}/>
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
          }}
        >
          <SearchboxHeader type={"All Timesheets"} />
          <SearchboxBody data={Tsdata} fieldMapping={fieldMapping} />
        </Paper>
        <Box sx={{ flex: 3, display: "flex", flexDirection: "column" , overflowX: "hidden"}}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <TimesheetInfoboxHeader head={"TS_Oct23"} />
            <TimesheetInfoboxTable info={info} />
          </Paper>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <PanelHeader />
            <TableContainer style={{ maxWidth: "100%", overflowX: "auto" }}>
              <Table>
                <PanelTableHeader tableData={tableData} />
                <PanelTableBody filledRows={filledRows} />
              </Table>
            </TableContainer>
          </Paper>
        </Box>
      </Box>
    </>
  );
}

export default TimesheetDetails;
