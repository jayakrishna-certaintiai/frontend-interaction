import React,{useState} from "react";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import Header from "../../components/Common/Header";
import { Paper, Box } from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import CompanySearchboxBody from "../../components/Companies/CompanySearchboxBody";
import InfoboxHeader from "../../components/Common/InfoboxHeader";
import CompanyInfoboxTable from "../../components/Companies/CompanyInfoboxTable";
import { Toolbar, Button } from '@mui/material';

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


function CompanyInfo() {
  const [selectedButton, setSelectedButton] = useState("Highlights");

  const buttonStyle = (buttonName) => ({
    textTransform: "capitalize",
    color: selectedButton === buttonName ? "white" : "#404040",
    fontSize: "11px",
    backgroundColor: selectedButton === buttonName ? "#03A69B" : "transparent",
    px:"4px",
    fontWeight: 600,
    borderRadius:  "20px" ,
    "&:hover" : {backgroundColor: selectedButton === buttonName ? "#03A69B" : "transparent", }
  });
  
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
          <CompanySearchboxBody data={data} />
        </Paper>
        <Box sx={{ flex: 3, display: "flex", flexDirection: "column" }}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <InfoboxHeader />
            <CompanyInfoboxTable info={info} />
          </Paper>
          <Box sx={{ display: "flex", gap: "20px" }}>
            <Paper elevation={3} sx={{ borderRadius: "20px", flex: 2,  }}>
                <Toolbar sx={{flexWrap:"wrap"}}>
                  {[
                    "Highlights",
                    "Details",
                    "Contacts",
                    "Projects",
                    "Workflows",
                    "Documents",
                    "Users",
                    "Configuration"
                  ].map((buttonName) => (
                    <Button
                      key={buttonName}
                      sx={buttonStyle(buttonName)}
                      onClick={() => setSelectedButton(buttonName)}
                    >
                      {buttonName}
                    </Button>
                  ))}
                </Toolbar>
              <Box sx={{borderTop:"1px solid #E4E4E4",p:1}}>
                <Box sx={{mt:2, borderRadius:"20px",border:"1px solid #E4E4E4",p:1,height:"200px"}}>Graph 1</Box>
                <Box sx={{mt:2, borderRadius:"20px",border:"1px solid #E4E4E4",p:1,height:"200px"}}>Graph 2</Box>
                <Box sx={{mt:2, borderRadius:"20px",border:"1px solid #E4E4E4",p:1,height:"200px"}}>Graph 3</Box>
                <Box sx={{mt:2, borderRadius:"20px",border:"1px solid #E4E4E4",p:1,height:"200px"}}>Graph 4</Box>
              </Box>
            </Paper>
            <Paper elevation={3} sx={{ borderRadius: "20px", flex: 1 }}>
            <Toolbar >
                  {[
                    "Alerts",
                    "Activity",
                    "Notes",
                    "History",
                  ].map((buttonName) => (
                    <Button
                      key={buttonName}
                      sx={buttonStyle(buttonName)}
                      onClick={() => setSelectedButton(buttonName)}
                    >
                      {buttonName}
                    </Button>
                  ))}
                </Toolbar>
              
            </Paper>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default CompanyInfo;
