import React from "react";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import Header from "../../components/Common/Header";
import { Paper, Box } from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import CompanySearchboxBody from "../../components/Companies/CompanySearchboxBody";
import InfoboxHeader from "../../components/Common/InfoboxHeader";
import CompanyInfoboxTable from "../../components/Companies/CompanyInfoboxTable";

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
            height: "70vh",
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
            <Paper elevation={3} sx={{ borderRadius: "20px", flex: 2, p: 1 }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa
              praesentium consectetur quibusdam sapiente, ex possimus atque,
              dolor maxime vitae voluptatem velit itaque odio reprehenderit
              veritatis? Magni vel voluptates officia veniam.
            </Paper>
            <Paper elevation={3} sx={{ borderRadius: "20px", flex: 1, p: 1 }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam
              eligendi quam delectus odio ex at, in debitis quisquam repellat?
              Possimus!
            </Paper>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default CompanyInfo;
