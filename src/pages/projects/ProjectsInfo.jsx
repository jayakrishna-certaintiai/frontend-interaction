import React from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import {
  Box,
  Button,
  InputBase,
  InputLabel,
  Paper,
  Typography,
} from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import ProjectsSearchboxBody from "../../components/Projects/ProjectsSearchboxBody";
import InfoboxHeader from "../../components/Common/InfoboxHeader";
import ProjectsInfoboxTable from "../../components/Projects/ProjectsInfoboxTable";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import SidePanelHeader from "../../components/Common/SidePanelHeader";
import EditIcon from "@mui/icons-material/Edit";
import MyChart from "../../components/Common/MyChart";

const data = [
  {
    id: 1,
    company: "Apple Inc.",
    projectID: "PR-000000049",
    name: "Ezra Carpenter",
    projectName: "Project 1",
  },
];

const info = [
  {
    rndHours: "1,440 Hours",
    rndExpense: "$ 12,638",
    uncertainHours: 26,
    company: "Apple Inc.",
    projectManager: "Ezra Carpenter",
    accountingYear: "2022",
  },
];

const arr = [
  "Financial",
  "Details",
  "Team",
  "TImesheets",
  "R&D History",
  "Documents",
  "Summary",
];
function ProjectsInfo() {
  return (
    <>
      <Header />
      <Navbar />
      <FloatingNotifications />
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
          <SearchboxHeader />
          <ProjectsSearchboxBody data={data} />
        </Paper>
        <Box sx={{ flex: 3, display: "flex", flexDirection: "column" }}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <InfoboxHeader head={"PR-000000049"} />
            <ProjectsInfoboxTable info={info} />
          </Paper>
          <Box sx={{ display: "flex", gap: "20px" }}>
            <Paper elevation={3} sx={{ borderRadius: "20px", flex: 2 }}>
              <MainPanelHeader arr={arr} first={arr[0]} />
              <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Box>
                    <Typography sx={{ color: "#9F9F9F", fontSize: "13px" }}>
                      Updated 3 minutes ago
                    </Typography>
                    <Typography sx={{ color: "#9F9F9F", fontSize: "13px" }}>
                      Updated by: Prabhu Balakrishnan
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    sx={{
                      borderRadius: "20px",
                      backgroundColor: "#00A398",
                      color: "white",
                      textTransform: "capitalize",
                    }}
                  >
                    <EditIcon sx={{ fontSize: "22px", mr: 1 }} />
                    Edit
                  </Button>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", mt:1, gap:2 }}>
                  <Box>
                    <InputLabel sx={{color:"#404040", fontSize:"14px"}}>Total Budget</InputLabel>
                    <InputBase
                      type="text"
                      sx={{
                        borderRadius: "20px",
                        height: "40px",
                        border: "1px solid #E4E4E4",
                        pl: 1,
                        mb: 1, // margin-bottom for spacing between label and input
                      }}
                    />
                  </Box>
                  <Box>
                    <InputLabel sx={{color:"#404040", fontSize:"14px"}}>Total Expenses Cumulated</InputLabel>
                    <InputBase
                      type="text"
                      sx={{
                        borderRadius: "20px",
                        height: "40px",
                        border: "1px solid #E4E4E4",
                        pl: 1,
                        mb: 1,
                      }}
                    />
                  </Box>
                  <Box>
                    <InputLabel sx={{color:"#404040", fontSize:"14px"}}>R&D Expenses Cumulated</InputLabel>
                    <InputBase
                      type="text"
                      sx={{
                        borderRadius: "20px",
                        height: "40px",
                        border: "1px solid #E4E4E4",
                        pl: 1,
                        mb: 1,
                      }}
                    />
                  </Box>
                </Box>
                <MyChart/>
              </Box>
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
