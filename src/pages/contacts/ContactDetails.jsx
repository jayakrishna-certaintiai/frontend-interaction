import React, { useState, useContext, useEffect } from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import SidePanelHeader from "../../components/Common/SidePanelHeader";
import { Box, Paper } from "@mui/material";
import InfoboxHeader from "../../components/Common/InfoboxHeader";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import SearchboxBody from "../../components/Common/SearchboxBody";
import { NotificationContext } from "../../context/NotificationContext";
import ContactInfoboxTable from "../../components/ContactDetails/ContactInfoboxTable";
import DetailsTab from "../../components/ContactDetails/DetailsTab";
import ProjectsTab from "../../components/ContactDetails/ProjectsTab";
import RndExpenseTab from "../../components/ContactDetails/RndExpenseTab";
import Salary from "../../components/ContactDetails/Salary";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";

const arr = ["Details", "Projects", "R&D Expense", "Salary"];

const fieldMapping = {
  Field0: "companyId",
  Field1: "firstName",
  Field2: "phone",
  Field3: "employeeTitle",
};

function ContactDetails() {
  const [selectedTab, setSelectedTab] = useState("Details");
  const [data, setData] = useState(null);
  const [contactData, setContactData] = useState(null);
  const { notifData, isNotificationVisible } = useContext(NotificationContext);

  const handleSelectedItem = (selectedItemData) => {
    // console.log("Selected Item Data:", selectedItemData);
    setData(selectedItemData);
  };

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/contacts/001/1/get-contacts`
        );
        console.log(response.data.data);
        setContactData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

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
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          <SearchboxHeader type={"All Contacts"} data={contactData}/>
          <SearchboxBody data={contactData} fieldMapping={fieldMapping} onItemSelected={handleSelectedItem}/>
        </Paper>
        <Box sx={{ flex: 3, display: "flex", flexDirection: "column" }}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <InfoboxHeader head={data?.firstName + " " + data?.lastName} page={"contacts"} />
            <ContactInfoboxTable data={data}/>
          </Paper>
          <Box sx={{ display: "flex", gap: "20px" }}>
            <Paper elevation={3} sx={{ borderRadius: "20px", flex: 2 }}>
              <MainPanelHeader
                arr={arr}
                first={arr[0]}
                onSelectedChange={handleSelectedTab}
                page={"contact-details"}
              />
              {selectedTab === "Details" && <DetailsTab />}
              {selectedTab === "Projects" && <ProjectsTab />}
              {selectedTab === "R&D Expense" && <RndExpenseTab />}
              {selectedTab === "Salary" && <Salary />}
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

export default ContactDetails;
