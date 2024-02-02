import { Paper, Table, TableContainer } from "@mui/material";
import React, { useState, useEffect } from "react";
import ActivityTableIntro from "../../components/Activity/ActivityTableIntro";
import TableHeader from "../../components/Common/TableHeader";
import ActivityTabTableBody from "../../components/Activity/ActivityTabTableBody";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";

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
      interactionTime: "2024-01-23T01:40:06.000Z",
      interactionActivityType: "Email",
      status: "Pending",
      interactionTo: "Prabhu Balakrishnan",
      interactionFrom: "Adam Smith",
      assignee: "Prabhu Balakrishnan",
      assigner: "Adam Smith",
      relatedTo: "Contact - Adam Smith",
      project: "PR-000000049",
      interactionSubject: "Information Pending",
      interactionDesc:
        "Lorem ipsum dolor sit amet lorem ipsum dolor sit amet lor…",
    },
    {
      id: 2,
      interactionTime: "2024-01-24T04:24:09.000Z",
      interactionActivityType: "Meeting",
      status: "Pending",
      interactionTo: "Adam Smith",
      interactionFrom: "Prabhu Balakrishnan",
      assignee: "Adam Smith",
      assigner: "Prabhu Balakrishnan",
      relatedTo: "Document",
      project: "PR-000000049",
      interactionSubject: "Document POC",
      interactionDesc:
        "Lorem ipsum dolor sit amet lorem ipsum dolor sit amet lor…",
    },
    {
      id: 3,
      interactionTime: "2024-01-24T07:46:44.000Z",
      interactionActivityType: "Call",
      status: "Pending",
      interactionTo: "Adam Smith",
      interactionFrom: "Prabhu Balakrishnan",
      assignee: "Adam Smith",
      assigner: "Prabhu Balakrishnan",
      relatedTo: "Apple Inc.",
      project: "PR-000000049",
      interactionSubject: "Information Pending",
      interactionDesc:
        "Lorem ipsum dolor sit amet lorem ipsum dolor sit amet lor…",
    },
    {
      id: 4,
      interactionTime: "2024-01-25T02:22:34.000Z",
      interactionActivityType: "Email",
      status: "Pending",
      interactionTo: "Adam Smith",
      interactionFrom: "Prabhu Balakrishnan",
      assignee: "Adam Smith",
      assigner: "Prabhu Balakrishnan",
      relatedTo: "Contact - Adam Smith",
      project: "PR-000000049",
      interactionSubject: "Information Pending",
      interactionDesc:
        "Lorem ipsum dolor sit amet lorem ipsum dolor sit amet lor…",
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
    "Interaction ID",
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
  const [selectedTab, setSelectedTab] = useState("Interactions");
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);

  const currentData = tableData1?.rows;

  const placeholderRow = {};
  while (currentData?.length < 15) {
    currentData.push(placeholderRow);
  }

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/interactions/001/1/get-interactions`
        );
        // console.log(response.data.data);
        setData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const handleSearch = (input) => {
    setSearch(input);
    // console.log(search)
  };

  useEffect(() => {
    if (data) {
      const filteredData = data?.filter(
        (task) =>
          task?.interactionID?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.interactionActivityType
            ?.toLowerCase()
            ?.includes(search?.toLowerCase()) ||
          task?.interactionSubject
            ?.toLowerCase()
            ?.includes(search?.toLowerCase()) ||
          task?.interactionTo?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.interactionFrom
            ?.toLowerCase()
            ?.includes(search?.toLowerCase()) ||
          task?.interactionDesc?.toLowerCase()?.includes(search?.toLowerCase())
        // task?.reconcileRevision?.toString()?.includes(search)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
    }
  }, [data, search]);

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
        <ActivityTableIntro
          onSelectedTab={handleSelectedTab}
          tab={selectedTab}
          onSearch={handleSearch}
        />
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            {selectedTab === "System Activity" && (
              <>
                <TableHeader tableData={tableData1} page={"activity"} />
                <ActivityTabTableBody data={currentData} tab={"Activity"} />
              </>
            )}
            {selectedTab === "Interactions" && (
              <>
                <TableHeader tableData={tableData2} page={"activity"} />
                <ActivityTabTableBody
                  data={filteredRows}
                  tab={"Interactions"}
                />
              </>
            )}
            {selectedTab === "Tasks" && (
              <>
                <TableHeader tableData={tableData3} page={"activity"} />
                <ActivityTabTableBody data={currentData} tab={"Tasks"} />
              </>
            )}
          </Table>
        </TableContainer>
      </Paper>
    </>
  );
}

export default Activity;
