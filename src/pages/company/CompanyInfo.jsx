import React from "react";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import Header from "../../components/Common/Header";
import { Paper, Box } from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import CompanySearchboxBody from "../../components/Companies/CompanySearchboxBody";
import InfoboxHeader from "../../components/Common/InfoboxHeader";
import CompanyInfoboxTable from "../../components/Companies/CompanyInfoboxTable";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import SidePanelHeader from "../../components/Common/SidePanelHeader";

const data = [
  {
    id: 1,
    company: "Apple Inc.",
    location: "California",
    contact: "(336) 222-7000",
  },
  {
    id: 1,
    company: "Burlington Textiles Corp of America",
    location: "Texas",
    contact: "(632) 782-2619",
  },
];

const info = [
  {
    primaryContact: "Adam Smith",
    projects: 12,
    type: "Parent",
    industry: "Technology",
    phone: "(336) 222-7000",
    employees: 28,
  },
  // ... you can add more data objects here
];

const arr = [
  "Highlights",
  "Details",
  "Contacts",
  "Projects",
  "Workflows",
  "Documents",
  "Users",
  "Configuration",
];

const fieldMapping = {
  Field0: 'company', 
  Field1: 'location',
  Field2: 'contact'
};

function CompanyInfo() {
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
          <SearchboxHeader type={"All Companies"}/>
          <CompanySearchboxBody data={data} fieldMapping={fieldMapping}/>
        </Paper>
        <Box sx={{ flex: 3, display: "flex", flexDirection: "column" }}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <InfoboxHeader head={"Apple Inc."} page={"companies"} />
            <CompanyInfoboxTable info={info} />
          </Paper>
          <Box sx={{ display: "flex", gap: "20px" }}>
            <Paper elevation={3} sx={{ borderRadius: "20px", flex: 2 }}>
              <MainPanelHeader arr={arr} first={arr[0]}/>
              <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1 }}>
                <Box
                  sx={{
                    mt: 2,
                    borderRadius: "20px",
                    border: "1px solid #E4E4E4",
                    p: 1,
                    height: "200px",
                  }}
                >
                  Graph 1
                </Box>
                <Box
                  sx={{
                    mt: 2,
                    borderRadius: "20px",
                    border: "1px solid #E4E4E4",
                    p: 1,
                    height: "200px",
                  }}
                >
                  Graph 2
                </Box>
                <Box
                  sx={{
                    mt: 2,
                    borderRadius: "20px",
                    border: "1px solid #E4E4E4",
                    p: 1,
                    height: "200px",
                  }}
                >
                  Graph 3
                </Box>
                <Box
                  sx={{
                    mt: 2,
                    borderRadius: "20px",
                    border: "1px solid #E4E4E4",
                    p: 1,
                    height: "200px",
                  }}
                >
                  Graph 4
                </Box>
              </Box>
            </Paper>
            <Paper
              elevation={3}
              sx={{ borderRadius: "20px", flex: 1, height: "70vh" }}
            >
              <SidePanelHeader />
              <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1 }}></Box>
            </Paper>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default CompanyInfo;
