import React, { useState, useContext, useEffect } from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { Box, Paper } from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import SearchboxBody from "../../components/Common/SearchboxBody";
import InfoboxHeader from "../../components/Common/InfoboxHeader";
import ProjectsInfoboxTable from "../../components/Projects/ProjectsInfoboxTable";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import SidePanelHeader from "../../components/Common/SidePanelHeader";
// import Financial from "../../components/Projects/Financial";
import Details from "../../components/Projects/Details";
import Team from "../../components/Projects/Team";
import Timesheet from "../../components/Projects/Timesheet";
import { NotificationContext } from "../../context/NotificationContext";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
// import RnDHistory from "../../components/Projects/RnDHistory";
// import Documents from "../../components/Projects/Documents";

const fieldMapping = {
  Field0: "companyId",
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
  
  const { notifData, isNotificationVisible } = useContext(NotificationContext);

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  const handleSelectedItem = (selectedItemData) => {
    // console.log("Selected Item Data:", selectedItemData);
    setData(selectedItemData);
  };

  const projectId = data?.projectId

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/projects/001/a0ds/get-projects`
        );
        setProjectsData(response.data.data);

        if(projectId){
          const response1 = await axios.get(
            `${BaseURL}/api/v1/projects/001/1/${projectId}/get-team-members`
          );
          setTeamData(response1.data.data);
  
          const response2 = await axios.get(
            `${BaseURL}/api/v1/projects/001/1/${projectId}/get-timesheets-by-project`
          );
          setTimesheetData(response2.data.data);
  
          const response3 = await axios.get(
            `${BaseURL}/api/v1/projects/001/1/${projectId}/project-details`
          );
          // console.log(response3.data.data)
          setDetails(response3.data.data);
        }else{
          console.error("projectId not available in data object");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [projectId]);

  const handleSearch = (input) => {
    setSearch(input);
    console.log(search)
  };

  useEffect(() => {
    if (projectsData) {
      const filteredData = projectsData.filter(
        (task) =>
          // task.projectManager.toLowerCase().includes(search.toLowerCase()) ||
          task.projectName.toLowerCase().includes(search.toLowerCase()) ||
          task.companyId.toString().includes(search)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
    }
    
  }, [projectsData, search]);

  return (
    <>
      <Header />
      <Navbar />
      {isNotificationVisible && <FloatingNotifications tasks={notifData?.tasks} />}
      <Box
        sx={{ display: "flex", width: "95%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            // flex: 1,
            width: "30%",
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "auto",
            overflowX: "hidden",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            }, 
          }}
        >
          <SearchboxHeader type={"All Projects"} onSearch={handleSearch} data={filteredRows}/>
          <SearchboxBody
            data={filteredRows}
            fieldMapping={fieldMapping}
            onItemSelected={handleSelectedItem}
          />
        </Paper>
        <Box sx={{ flex: 3, display: "flex", flexDirection: "column" }}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <InfoboxHeader head={data?.projectName} page={"projects"} />
            <ProjectsInfoboxTable info={data} />
          </Paper>
          <Box sx={{ display: "flex", gap: "20px" }}>
            <Paper elevation={3} sx={{ borderRadius: "20px", flex: 2 }}>
              <MainPanelHeader
                arr={arr}
                first={arr[0]}
                onSelectedChange={handleSelectedTab}
              />
              {/* {selectedTab === "Financial" && <Financial />} */}
              {selectedTab === "Details" && <Details data={details}/>}
              {selectedTab === "Team" && <Team data={teamData} />}
              {selectedTab === "Timesheets" && (
                <Timesheet data={timesheetData} />
              )}
              {/* {selectedTab === "R&D History" && <RnDHistory />}
              {selectedTab === "Documents" && <Documents />} */}
            </Paper>
            <Paper
              elevation={3}
              sx={{ borderRadius: "20px", flex: 1, height: "70vh" }}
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
