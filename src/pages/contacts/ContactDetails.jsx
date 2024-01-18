import React , {useState,useContext} from 'react'
import Header from '../../components/Common/Header'
import Navbar from '../../components/Common/Navbar'
import FloatingNotifications from '../../components/Common/FloatingNotifications'
import MainPanelHeader from '../../components/Common/MainPanelHeader'
import SidePanelHeader from '../../components/Common/SidePanelHeader'
import { Box, Paper } from '@mui/material'
import InfoboxHeader from '../../components/Common/InfoboxHeader'
import SearchboxHeader from '../../components/Common/SearchboxHeader'
import SearchboxBody from '../../components/Common/SearchboxBody'
import { NotificationContext } from '../../context/NotificationContext'
import ContactInfoboxTable from '../../components/ContactDetails/ContactInfoboxTable'
import DetailsTab from '../../components/ContactDetails/DetailsTab'
import ProjectsTab from '../../components/ContactDetails/ProjectsTab'
import RndExpenseTab from '../../components/ContactDetails/RndExpenseTab'
import Salary from '../../components/ContactDetails/Salary'

const arr = [
  "Details",
  "Projects",
  "R&D Expense",
  "Salary",
];

const data = [
  {
    name: "Adam Smith",
    role:"Finance Head",
    company:"Apple Inc.",
    phone:"(336) 222-7000"
  }
]

const fieldMapping = {
  Field0: "company",
  Field1: "name",
  Field2: "phone",
  Field3: "role",
};


function ContactDetails() {
  const [selectedTab, setSelectedTab] = useState("Details");

  const { notifData, isNotificationVisible } = useContext(NotificationContext);

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  return (
    <>
        <Header/>
        <Navbar/>
        {isNotificationVisible && <FloatingNotifications tasks={notifData?.tasks}/>}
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
          <SearchboxHeader type={"All Contacts"} />
          <SearchboxBody data={data} fieldMapping={fieldMapping}/>
        </Paper>
        <Box sx={{ flex: 3, display: "flex", flexDirection: "column" }}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <InfoboxHeader head={"Adam Smith"} page={"contacts"} />
            <ContactInfoboxTable/>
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
  )
}

export default ContactDetails