import { Box, Paper } from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import InfoboxHeader from "../../components/Common/InfoboxHeader";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import SearchboxBody from "../../components/Common/SearchboxBody";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import SidePanelHeader from "../../components/Common/SidePanelHeader";
import ContactInfoboxTable from "../../components/ContactDetails/ContactInfoboxTable";
import DetailsTab from "../../components/ContactDetails/DetailsTab";
import ProjectsTab from "../../components/ContactDetails/ProjectsTab";
import RndExpenseTab from "../../components/ContactDetails/RndExpenseTab";
import Salary from "../../components/ContactDetails/Salary";
import usePinnedData from "../../components/CustomHooks/usePinnedData";
import { BaseURL } from "../../constants/Baseurl";
import { ContactContext } from "../../context/ContactContext";
import { FilterListContext } from "../../context/FiltersListContext";
import { NotificationContext } from "../../context/NotificationContext";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import {
  getTimeDifference,
  updateTimeDiff,
  updateTimeDifference,
} from "../../utils/helper/UpdateTimeDifference";

const fieldMapping = {
  Field0: "companyName",
  Field1: "firstName",
  Field2: "phone",
  Field3: "employeeTitle",
};

function ContactDetails() {
  const arr = [
    { name: "Details", isAuth: useHasAccessToFeature("F034", "P000000003") },
    { name: "Projects", isAuth: useHasAccessToFeature("F035", "P000000003") },
    {
      name: "R&D Expense",
      isAuth: useHasAccessToFeature("F036", "P000000003"),
    },
    { name: "Salary", isAuth: useHasAccessToFeature("F037", "P000000003") },
  ];
  const { pinnedObject } = usePinnedData();
  const [selectedTab, setSelectedTab] = useState("Details");
  const [data, setData] = useState(null);
  const [contactDetails, setContactDetails] = useState(null);
  const [contactProjects, setContactProjects] = useState(null);
  const [contactSalary, setContactSalary] = useState(null);
  const [contactRnd, setContactRnd] = useState(null);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  const [latestDetailUpdateTime, setLatestDetailUpdateTime] =
    useState("Just now");
  const [latestProjectUpdateTime, setLatestProjectUpdateTime] =
    useState("Just now");
  const [latestSalaryUpdateTime, setLatestSalaryUpdateTime] =
    useState("Just now");
  const {
    contactFilterState,
    setIsContactFilterApplied,
    fetchContactData,
    contactData,
    setCurrentState,
    currentState,
  } = useContext(ContactContext);
  const [latestRnDUpdateTime, setLatestRnDUpdateTime] = useState("Just now");
  const [pinStates, setPinStates] = useState({
    "All Contacts": false,
    "Recently Viewed": false,
  });
  const { fetchUserDetails } = useContext(FilterListContext);

  const handleSelectedItem = (selectedItemData) => {
    // console.log("Selected Item Data:", selectedItemData);
    setData(selectedItemData);
  };

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  const contactId = data?.contactId;

  const appliedFilters = {
    Clients: contactFilterState.company,
    Title: contactFilterState.titleName,
  };

  useEffect(() => {
    setCurrentState(
      pinnedObject?.CONT === "RV" ? "Recently Viewed" : "All Contacts"
    );
  }, []);

  useEffect(() => {
    const shouldFetchWithFiltersContact =
      contactFilterState.companyId.length > 0 ||
      contactFilterState.titleName !== "";
    if (shouldFetchWithFiltersContact) {
      let contactOptions = {
        ...(contactFilterState.companyId.length > 0 && {
          companyIds: contactFilterState.companyId,
        }),
        ...(contactFilterState.titleName !== "" && {
          employeeTitles: [contactFilterState.titleName],
        }),
      };
      fetchContactData(contactOptions);
    } else {
      fetchContactData();
    }
  }, [currentState]);

  const applyFiltersAndFetch = (filters) => {
    if (areFiltersApplied(appliedFilters)) {
      fetchContactData(filters);
      setIsContactFilterApplied(true);
    } else {
      toast.error("Please select at least one filter.");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (contactId) {
          const response1 = await axios.get(
            `${BaseURL}/api/v1/contacts/001/1/${contactId}/get-contact-details`
          );
          // console.log(response1.data.data)
          setContactDetails(response1.data.data);

          const response2 = await axios.get(
            `${BaseURL}/api/v1/contacts/001/1/${contactId}/get-projects`
          );
          // console.log(response2.data.data)
          setContactProjects(response2.data.data);

          const response3 = await axios.get(
            `${BaseURL}/api/v1/contacts/001/1/${contactId}/get-contact-salary`
          );
          // console.log(response3.data.data)
          setContactSalary(response3.data.data);

          const response4 = await axios.get(
            `${BaseURL}/api/v1/contacts/user/company/${contactId}/get-rnd-expense-by-contact`
          );
          // console.log(response4.data.data)
          setContactRnd(response4.data.data);
        } else {
          console.error("contactId not available in data object");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [contactId]);
  // console.log(contactId)
  // console.log(contactDetails, contactProjects, contactSalary)

  const handleSearch = (input) => {
    setSearch(input);
  };

  useEffect(() => {
    if (contactData) {
      const filteredData = contactData?.filter(
        (task) =>
          // task.projectManager.toLowerCase().includes(search.toLowerCase()) ||
          task?.employeeTitle?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.phone?.toString()?.includes(search?.toLowerCase()) ||
          task?.companyName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          `${task?.firstName} ${task?.lastName}`
            ?.toLowerCase()
            ?.includes(search?.toLowerCase())
        // task?.companyId?.toString()?.includes(search)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
    }
  }, [contactData, search]);

  useEffect(() => {
    const timeDifference = updateTimeDifference(contactData, "createdTime");
    setLatestUpdateTime(timeDifference);
  }, [contactData]);

  useEffect(() => {
    const timeDifference = updateTimeDiff(contactDetails?.modifiedTime);
    setLatestDetailUpdateTime(timeDifference);
  }, [contactDetails]);

  useEffect(() => {
    const timeDifference1 = getTimeDifference(contactProjects, "modifiedTime");
    setLatestProjectUpdateTime(timeDifference1);
  }, [contactProjects]);

  useEffect(() => {
    const timeDifference2 = updateTimeDiff(contactSalary, "modifiedTime");
    setLatestSalaryUpdateTime(timeDifference2);
  }, [contactSalary]);

  // useEffect(() => {
  //   const timeDifference3 = getTimeDifference(contactRnd, "modifiedTime");
  //   setLatestRnDUpdateTime(timeDifference3);
  // }, [contactRnd]);

  const { updateAlertCriteria } = useContext(NotificationContext);

  useEffect(() => {
    const pageName = "contact";
    const relationId = contactId;

    updateAlertCriteria(pageName, relationId);

    return () => updateAlertCriteria(null, null);
  }, [contactId]);

  const handleSelectedHeaderItem = (item) => {
    setCurrentState(item);
  };

  const isDownload = useHasAccessToFeature("F033", "P000000006");

  useEffect(() => {
    const updatedPinStates = {
      "All Contacts": pinnedObject.CONT === "ALL",
      "Recently Viewed": pinnedObject.CONT === "RV",
    };
    setPinStates(updatedPinStates);
  }, [pinnedObject.CONT]);

  const togglePinState = (selectedHeading) => {
    setPinStates((prevStates) => {
      const resetStates = Object.keys(prevStates).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {});

      const newState = {
        ...resetStates,
        [selectedHeading]: !prevStates[selectedHeading],
      };

      const allFalse =
        !newState["All Contacts"] && !newState["Recently Viewed"];
      if (allFalse) {
        newState["All Contacts"] = true;
      }

      return newState;
    });
  };

  const updatePinState = async (newState) => {
    const newPinnedObject = {
      ...pinnedObject,
      CONT: newState,
    };

    const pinString = Object.entries(newPinnedObject)
      .map(([key, value]) => `${key}:${value}`)
      .join("|");

    const config = {
      method: "put",
      url: `${BaseURL}/api/v1/users/${localStorage.getItem(
        "userid"
      )}/edit-user`,
      headers: { "Content-Type": "application/json" },
      data: JSON.stringify({ pin: pinString }),
    };

    try {
      const response = await axios.request(config);
      console.log(response.data);
      fetchUserDetails();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const newState = Object.keys(pinStates).find(
      (key) => pinStates[key] === true
    );

    if (newState) {
      const newStateValue = newState === "All Contacts" ? "ALL" : "RV";

      updatePinState(newStateValue)
        .then(() => {
          console.log(`Pin state updated to ${newStateValue}`);
        })
        .catch((error) => {
          console.error("Failed to update pin state:", error);
        });
    }
  }, [pinStates]);

  return (
    <>
      <Box
        sx={{ display: "flex", width: "98%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          sx={{
            display: "flex",
            width: "23%",
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "hidden",
            boxShadow: "0px 3px 6px #0000001F",
          }}
        >
          <SearchboxHeader
            type={
              pinnedObject?.CONT === "RV" ? "Recently Viewed" : "All Contacts"
            }
            data={filteredRows}
            onSearch={handleSearch}
            latestUpdateTime={latestUpdateTime}
            items={["All Contacts", "Recently Viewed"]}
            page="contact"
            onApplyFilters={applyFiltersAndFetch}
            searchPermission={useHasAccessToFeature("F033", "P000000009")}
            onSelectedItem={handleSelectedHeaderItem}
            isPinnedState={pinStates[currentState]}
            onPinClicked={() => togglePinState(currentState)}
          />
          <Box sx={{ overflowY: "auto" }}>
            <SearchboxBody
              data={filteredRows}
              fieldMapping={fieldMapping}
              onItemSelected={handleSelectedItem}
              page={"contact"}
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
            <InfoboxHeader
              head={
                data?.firstName && data?.lastName
                  ? data?.firstName + " " + data?.lastName
                  : ""
              }
              page={"contacts"}
              downloadPermission={isDownload}
            />
            <ContactInfoboxTable data={data} />
          </Paper>
          <Box sx={{ display: "flex", gap: "20px", mb: 2 }}>
            <Paper
              sx={{
                borderRadius: "20px",
                width: "66%",
                boxShadow: "0px 3px 6px #0000001F",
              }}
            >
              <MainPanelHeader
                arr={arr}
                first={arr[0]?.name}
                onSelectedChange={handleSelectedTab}
                page={"contact-details"}
              />
              {useHasAccessToFeature("F034", "P000000003") &&
                selectedTab === "Details" && (
                  <DetailsTab
                    data={contactDetails}
                    latestUpdateTime={latestDetailUpdateTime}
                    modifiedBy={contactDetails?.modifiedBy}
                  />
                )}
              {useHasAccessToFeature("F035", "P000000003") &&
                selectedTab === "Projects" && (
                  <ProjectsTab
                    data={contactProjects}
                    modifiedBy={latestProjectUpdateTime?.modifiedBy}
                    latestUpdateTime={latestProjectUpdateTime?.difference}
                  />
                )}
              {useHasAccessToFeature("F036", "P000000003") &&
                selectedTab === "R&D Expense" && (
                  <RndExpenseTab
                    data={contactRnd}
                    // modifiedBy={contactRnd?.modifiedBy}
                    // latestUpdateTime={latestRnDUpdateTime?.difference}
                  />
                )}
              {useHasAccessToFeature("F037", "P000000003") &&
                selectedTab === "Salary" && (
                  <Salary
                    data={contactSalary}
                    modifiedBy={contactSalary?.modifiedBy}
                    latestUpdateTime={latestSalaryUpdateTime}
                  />
                )}
            </Paper>
            <Paper
              sx={{
                borderRadius: "20px",
                width: "34%",
                height: "70vh",
                boxShadow: "0px 3px 6px #0000001F",
              }}
            >
              <SidePanelHeader type="contact" id={contactId} />
            </Paper>
          </Box>
        </Box>
      </Box>
      <Toaster />
    </>
  );
}

export default ContactDetails;
