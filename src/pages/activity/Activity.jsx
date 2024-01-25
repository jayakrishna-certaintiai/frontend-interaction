import { Paper, Table, TableContainer } from "@mui/material";
import React, { useState } from "react";
import ActivityTableIntro from "../../components/Activity/ActivityTableIntro";
import TableHeader from "../../components/Common/TableHeader";
import ActivityTabTableBody from "../../components/Activity/ActivityTabTableBody";

const tableData1 = {
  columns: [
    "Timestamp",
    "Type",
    "To",
    "From",
    "Related To",
    "Subject",
    "Body",
    "",
  ],
  rows: [
    {
      id: 1,
      timestamp: "29/10/2023 12:45:34",
      type: "Email",
      status:"Pending",
      to: "Prabhu Balakrishnan",
      from: "Adam Smith",
      assignee: "Prabhu Balakrishnan",
      assigner: "Adam Smith",
      relatedTo: "Contact - Adam Smith",
      project: "PR-000000049",
      subject: "Information Pending",
      body: "Lorem ipsum dolor sit amet lorem ipsum dolor sit amet lor…",
    },
    {
      id: 2,
      timestamp: "29/10/2023 12:45:53",
      type: "Meeting",
      status:"Pending",
      to: "Adam Smith",
      from: "Prabhu Balakrishnan",
      assignee: "Adam Smith",
      assigner: "Prabhu Balakrishnan",
      relatedTo: "Document",
      project: "PR-000000049",
      subject: "Document POC",
      body: "Lorem ipsum dolor sit amet lorem ipsum dolor sit amet lor…",
    },
    {
      id: 3,
      timestamp: "29/10/2023 11:04:03",
      type: "Call",
      status:"Pending",
      to: "Adam Smith",
      from: "Prabhu Balakrishnan",
      assignee: "Adam Smith",
      assigner: "Prabhu Balakrishnan",
      relatedTo: "Apple Inc.",
      project: "PR-000000049",
      subject: "Information Pending",
      body: "Lorem ipsum dolor sit amet lorem ipsum dolor sit amet lor…",
    },
    {
      id: 4,
      timestamp: "28/10/2023 16:51:23",
      type: "Email",
      status:"Pending",
      to: "Adam Smith",
      from: "Prabhu Balakrishnan",
      assignee: "Adam Smith",
      assigner: "Prabhu Balakrishnan",
      relatedTo: "Contact - Adam Smith",
      project: "PR-000000049",
      subject: "Information Pending",
      body: "Lorem ipsum dolor sit amet lorem ipsum dolor sit amet lor…",
    },
  ],
};
const tableData2 = {
  columns: [
    "Timestamp",
    "Type",
    "To",
    "From",
    "Related To",
    "Project",
    "Subject",
    "Body",
    "",
  ],
};
const tableData3 = {
  columns: [
    "Timestamp",
    "Type",
    "Status",
    "Assignee",
    "Assigner",
    "Related To",
    "Subject",
    "Body",
    "",
  ],
};

function Activity() {
  const [selectedTab, setSelectedTab] = useState("Activity");
  const currentData = tableData1?.rows;

  const placeholderRow = {};
  while (currentData?.length < 15) {
    currentData.push(placeholderRow);
  }

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  return (
    <>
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
        <ActivityTableIntro onSelectedTab={handleSelectedTab} tab={selectedTab}/>
        <TableContainer
          sx={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            {selectedTab === "Activity" && (
              <>
                <TableHeader tableData={tableData1} page={"activity"} />
                <ActivityTabTableBody data={currentData} tab={"Activity"}/>
              </>
            )}
            {selectedTab === "Interactions" && (
              <>
                <TableHeader tableData={tableData2} page={"activity"} />
                <ActivityTabTableBody data={currentData} tab={"Interactions"}/>
              </>
            )}
            {selectedTab === "Tasks" && (
              <>
                <TableHeader tableData={tableData3} page={"activity"} />
                <ActivityTabTableBody data={currentData} tab={"Tasks"}/>
              </>
            )}
          </Table>
        </TableContainer>
      </Paper>
    </>
  );
}

export default Activity;
