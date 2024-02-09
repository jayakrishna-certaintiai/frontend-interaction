import React, { useState, useEffect } from "react";
import { Box, Paper } from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import SearchboxBody from "../../components/Common/SearchboxBody";
import InfoboxHeader from "../../components/Common/InfoboxHeader";
import ProjectsInfoboxTable from "../../components/Projects/ProjectsInfoboxTable";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import SidePanelHeader from "../../components/Common/SidePanelHeader";
import Financial from "../../components/Projects/Financial";
import Details from "../../components/Projects/Details";
import Team from "../../components/Projects/Team";
import Timesheet from "../../components/Projects/Timesheet";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import ComingSoonTab from "../../components/Common/ComingSoonTab";
import { updateTimeDiff } from "../../utils/helper/UpdateTimeDifference";
// import RnDHistory from "../../components/Projects/RnDHistory";
// import Documents from "../../components/Projects/Documents";

const fieldMapping = {
  Field0: "companyName",
  // Field1: "projectId",
  Field2: "projectManager",
  Field3: "projectName",
};

const arr = [
  "Financial",
  "Details",
  "Team",
  "Timesheets",
  "R&D History",
  "Documents",
  "R&D Override",
];
function ProjectsInfo() {
  const [selectedTab, setSelectedTab] = useState("Financial");
  const [projectsData, setProjectsData] = useState(null);
  const [data, setData] = useState(null);
  const [teamData, setTeamData] = useState(null);
  const [timesheetData, setTimesheetData] = useState(null);
  const [details, setDetails] = useState(null);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [totalBudget, setTotalBudget] = useState(null);
  const [totalExpense, setTotalExpense] = useState(null);
  const [rndExpense, setRndExpense] = useState(null);
  const [date, setDate] = useState(null);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  const handleSelectedItem = (selectedItemData) => {
    // console.log("Selected Item Data:", selectedItemData);
    setData(selectedItemData);
  };

  const projectId = data?.projectId;
  const companyId = data?.companyId;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/projects/001/a0ds/get-projects`
        );
        setProjectsData(response.data.data);

        if (projectId && companyId) {
          const response1 = await axios.get(
            `${BaseURL}/api/v1/projects/001/${companyId}/${projectId}/get-team-members`
          );
          setTeamData(response1.data.data);

          const response2 = await axios.get(
            `${BaseURL}/api/v1/projects/001/${companyId}/${projectId}/get-timesheets-by-project`
          );
          setTimesheetData(response2.data.data);

          const response3 = await axios.get(
            `${BaseURL}/api/v1/projects/001/${companyId}/${projectId}/project-details`
          );
          setDetails(response3.data.data);

          const response4 = await axios.get(
            `${BaseURL}/api/v1/projects/001/${companyId}/${projectId}/get-project-financials`
          );
          // console.log(response4.data.data)
          setTotalBudget(response4.data.data?.map((item) => Number(item?.TotalExpense)))
          setTotalExpense(response4.data.data?.map((item) => Number(item?.TotalExpense)))
          setRndExpense(response4.data.data?.map((item) => Number(item?.projectRnDExpense)))
          setDate(response4.data.data?.map((item) => item?.projectDate))

        } else {
          console.error("projectId not available in data object");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [projectId, companyId]);

  const handleSearch = (input) => {
    setSearch(input);
    console.log(search);
  };

  useEffect(() => {
    const timeDifference = updateTimeDiff(details);
    setLatestUpdateTime(timeDifference);
  }, [details]);


  useEffect(() => {
    if (projectsData) {
      const filteredData = projectsData?.filter(
        (task) =>
          // task.projectManager.toLowerCase().includes(search.toLowerCase()) ||
          task?.projectName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyId?.toString()?.includes(search)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
    }
  }, [projectsData, search]);

  return (
    <>
      <Box
        sx={{ display: "flex", width: "98%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          sx={{
            display: "flex",
            // flex: 1,
            width: "23%",
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "hidden",
            boxShadow: "0px 3px 6px #0000001F",
            // scrollbarWidth: "none",
            // msOverflowStyle: "none",
            // "&::-webkit-scrollbar": {
            //   display: "none",// },
          }}
        >
          <SearchboxHeader
            type={"All Projects"}
            onSearch={handleSearch}
            data={filteredRows}
            items={["All Projects", "Recently Viewed"]}
          />
          <Box sx={{ overflowY: "auto" }}>
            <SearchboxBody
              data={filteredRows}
              fieldMapping={fieldMapping}
              onItemSelected={handleSelectedItem}
              page={"project"}
            />
          </Box>
        </Paper>
        <Box sx={{ width: "77%", display: "flex", flexDirection: "column" }}>
          <Paper
            sx={{
              borderRadius: "20px",
              mb: 3,
              boxShadow: "0px 3px 6px #0000001F",
            }}
          >
            <InfoboxHeader head={data?.projectName} page={"projects"} />
            <ProjectsInfoboxTable
              info={data}
              onSelectedChange={handleSelectedTab}
            />
          </Paper>
          <Box sx={{ display: "flex", gap: "20px" }}>
            <Paper
              sx={{
                borderRadius: "20px",
                width: "66%",
                boxShadow: "0px 3px 6px #0000001F",
              }}
            >
              <MainPanelHeader
                arr={arr}
                first={arr[0]}
                onSelectedChange={handleSelectedTab}
                selectedTab={selectedTab}
              />
              {selectedTab === "Financial" && (
                <Financial
                  data={details?.overview}
                  totalBudget={totalBudget}
                  totalExpense={totalExpense}
                  rndExpense={rndExpense}
                  date={date}
                />
              )}
              {selectedTab === "Details" && <Details data={details} latestUpdateTime={latestUpdateTime}/>}
              {selectedTab === "Team" && <Team data={teamData} />}
              {selectedTab === "Timesheets" && (
                <Timesheet data={timesheetData} />
              )}
              {selectedTab === "R&D History" && <ComingSoonTab />}
              {selectedTab === "Documents" && <ComingSoonTab />}
              {selectedTab === "R&D Override" && <ComingSoonTab />}

              {/* {selectedTab === "R&D History" && <RnDHistory />}
              {selectedTab === "Documents" && <Documents />} */}
            </Paper>
            <Paper
              sx={{
                borderRadius: "20px",
                width: "34%",
                height: "70vh",
                boxShadow: "0px 3px 6px #0000001F",
              }}
            >
              <SidePanelHeader />
            </Paper>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default ProjectsInfo;
