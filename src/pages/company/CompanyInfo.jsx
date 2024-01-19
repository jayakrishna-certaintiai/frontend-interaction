import React, { useState, useContext, useEffect } from "react";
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
import { NotificationContext } from "../../context/NotificationContext";
// import Highlights from "../../components/CompanyDetails/Highlights";
import CompanyDetails from "../../components/CompanyDetails/CompanyDetails";
import CompanyContacts from "../../components/CompanyDetails/CompanyContacts";
import CompanyProjects from "../../components/CompanyDetails/CompanyProjects";
// import CompanyWorkflows from "../../components/CompanyDetails/CompanyWorkflows";
// import Documents from "../../components/Projects/Documents";
// import CompanyUsers from "../../components/CompanyDetails/CompanyUsers";
// import Configuration from "../../components/CompanyDetails/Configuration";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";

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
  Field0: "companyName",
  Field1: "billingAddress",
  Field2: "primaryContact",
};

function CompanyInfo() {
  const [selectedTab, setSelectedTab] = useState("Highlights");
  const [data, setData] = useState(null);
  const [companyData, setCompanyData] = useState(null);
  const [companyDetails, setCompanyDetails] = useState(null);
  const [companyContacts, setCompanyContacts] = useState(null);
  const [companyProjects, setCompanyProjects] = useState(null);
  const { notifData, isNotificationVisible } = useContext(NotificationContext);

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  const handleSelectedItem = (selectedItemData) => {
    // console.log("Selected Item Data:", selectedItemData);
    setData(selectedItemData);
  };
  const companyId = data?.companyId; 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/company/001/get-company-list`
        );
        // console.log(response.data.data);
        setCompanyData(response.data.data);

        // console.log("companyId: " , companyId);
        if (companyId) {
          const response1 = await axios.get(
            `${BaseURL}/api/v1/company/001/${companyId}/get-company-details`
          );
          // console.log(response1.data.data)
          setCompanyDetails(response1.data.data);

          const response2 = await axios.get(
            `${BaseURL}/api/v1/company/001/${companyId}/get-contacts-by-company`
          );
          // console.log(response2.data.data)
          setCompanyContacts(response2.data.data);

          const response3 = await axios.get(
            `${BaseURL}/api/v1/company/001/${companyId}/get-projects-by-company`
          );
          // console.log(response3.data.data)
          setCompanyProjects(response3.data.data);
        } else {
          console.error("companyId not available in data object");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [companyId]);

  return (
    <>
      <Header />
      <Navbar />
      {isNotificationVisible && (
        <FloatingNotifications tasks={notifData?.tasks} />
      )}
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
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <SearchboxHeader type={"All Companies"} data={companyData} />
          <CompanySearchboxBody
            data={companyData}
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
            <InfoboxHeader head={data?.companyName} page={"companies"} />
            <CompanyInfoboxTable info={data} />
          </Paper>
          <Box sx={{ display: "flex", gap: "20px" }}>
            <Paper elevation={3} sx={{ borderRadius: "20px", flex: 2 }}>
              <MainPanelHeader
                arr={arr}
                first={arr[0]}
                onSelectedChange={handleSelectedTab}
              />
              {/* {selectedTab === "Highlights" && <Highlights />} */}
              {selectedTab === "Details" && <CompanyDetails data={companyDetails}/>}
              {selectedTab === "Contacts" && <CompanyContacts data={companyContacts}/>}
              {selectedTab === "Projects" && <CompanyProjects data={companyProjects}/>}
              {/* {selectedTab === "Workflows" && <CompanyWorkflows />} */}
              {/* {selectedTab === "Documents" && <Documents />} */}
              {/* {selectedTab === "Users" && <CompanyUsers />}
              {selectedTab === "Configuration" && <Configuration />} */}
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
