import { Box, Paper, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import SearchboxBody from "../../components/Common/SearchboxBody";
import InfoboxHeader from "../../components/Common/InfoboxHeader";
import ReconciliationInfoboxTable from "../../components/ReconciliationDetails/ReconciliationInfoboxTable";
import TaskHoursClassification from "../../components/ReconciliationDetails/TaskHoursClassification";
import TaskList from "../../components/ReconciliationDetails/TaskList";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import Reconcile from "../../components/ReconciliationDetails/Reconcile";
import PastRevisions from "../../components/ReconciliationDetails/PastRevisions";
import Interactions from "../../components/ReconciliationDetails/Interactions";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";

const fieldMapping = {
  Field0: "reconcileSummary",
  Field1: "reconcileId",
  Field2: "reconcileRnDHoursOverride",
  Field3: "timesheetId",
};

const columnsTable1 = [
  "Non R&D Hours",
  "R&D Hours",
  "R&D Expense",
  "Uncertain Hours",
];

const columnsTable2 = [
  "Task Date",
  "Employee",
  "Task Description",
  "Task Hours",
];

const columnsTable3 = [
  "Timestamp",
  "Modified By",
  "R&D Hours",
  "R&D Task Description",
];

const tableData2 = [
  {
    timestamp: "12/11/2023 14:35:23",
    modifiedBy: "Prabhu Balakrishnan",
    taskDescription:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore blanditiis eaque dignissimos.",
    rndHours: "20",
  },
];

const arr = ["Reconcile", "Past Revisions", "Interactions"];

function ReconciliationDetails() {
  const [selectedTab, setSelectedTab] = useState("Reconcile");
  const [reconciliationData, setReconciliationData] = useState(null);
  const [data, setData] = useState(null);
  const [overviewData, setOverviewData] = useState(null);
  // const overviewDataRef = useRef(null);

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  const handleSelectedItem = (selectedItemData) => {
    // console.log("Selected Item Data:", selectedItemData);
    setData(selectedItemData);
  };

  const reconcileId = data?.reconcileId;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/reconciliations/001/1/get-reconciliations`
        );
        // console.log(response.data.data);
        setReconciliationData(response.data.data);

        if (reconcileId) {
          const response1 = await axios.get(`${BaseURL}/api/v1/reconciliations/001/1/${reconcileId}/get-overview`);
          setOverviewData(response1.data.data.data)
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [reconcileId]);

  return (
    <>
      <Box
        sx={{ display: "flex", width: "95%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            width: "23%",
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <SearchboxHeader
            type={"Open Reconciliations"}
            data={reconciliationData}
          />
          <SearchboxBody
            data={reconciliationData}
            fieldMapping={fieldMapping}
            onItemSelected={handleSelectedItem}
            page={"reconciliation"}
          />
        </Paper>
        <Box sx={{ width: "77%", display: "flex", flexDirection: "column" }}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <InfoboxHeader head={"WR-0007564"} page={"reconciliations"} />
            <ReconciliationInfoboxTable data={overviewData}/>
          </Paper>
          <Box sx={{ display: "flex", gap: "20px" }}>
            <Paper
              elevation={3}
              sx={{
                borderRadius: "20px",
                flex: 1,
                p: 1.5,
                height: "35vw",
                overflowY: "auto",
                scrollbarWidth: "none", // For Firefox
                msOverflowStyle: "none", // For Internet Explorer 10+
                "&::-webkit-scrollbar": {
                  display: "none", // For WebKit browsers like Chrome and Safari
                },
              }}
            >
              <Typography
                sx={{
                  color: "#404040",
                  fontSize: "13px",
                  fontWeight: "500",
                  mb: "7px",
                }}
              >
                Timesheet Task Hours Classification
              </Typography>
              <TaskHoursClassification columns={columnsTable1} data={overviewData}/>
              <Typography
                sx={{
                  color: "#404040",
                  fontSize: "13px",
                  fontWeight: "500",
                  mb: "7px",
                  mt: "7px",
                }}
              >
                Timesheet Task Summary (for Uncertain Hours)
              </Typography>
              <Typography
                sx={{
                  color: "#404040",
                  fontSize: "13px",
                  fontWeight: "400",
                  mb: "7px",
                }}
              >
                Lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem
                ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum
                dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit
                amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem
                ipsum dolor sit amet lorem ipsum dolor sit amet.
              </Typography>
              <Typography
                sx={{
                  color: "#404040",
                  fontSize: "13px",
                  fontWeight: "500",
                  mb: "7px",
                  mt: "7px",
                }}
              >
                Timesheet Tasks List (for Uncertain Hours)
              </Typography>
              <TaskList columns={columnsTable2} data={overviewData} />
            </Paper>
            <Paper
              elevation={3}
              sx={{
                borderRadius: "20px",
                flex: 1,
                height: "35vw",
                overflowX: "auto",
                // scrollbarWidth: "none", // For Firefox
                // msOverflowStyle: "none", // For Internet Explorer 10+
                // "&::-webkit-scrollbar": {
                //   display: "none", // For WebKit browsers like Chrome and Safari
                // },
              }}
            >
              <MainPanelHeader
                arr={arr}
                first={arr[0]}
                onSelectedChange={handleSelectedTab}
                page={"reconciliation"}
              />
              {selectedTab === "Reconcile" && <Reconcile />}
              {selectedTab === "Past Revisions" && (
                <PastRevisions columns={columnsTable3} data={tableData2} />
              )}
              {selectedTab === "Interactions" && <Interactions />}
            </Paper>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default ReconciliationDetails;
