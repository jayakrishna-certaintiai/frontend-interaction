import {
  Box,
  Paper,
} from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import usePinnedData from "../../components/CustomHooks/usePinnedData";
import CaseInfoboxHeader from "../../components/Cases/CasesInfoboxHeader";
import CaseInfoboxTable from "../../components/Cases/CasesInfoboxTable";
import { BaseURL } from "../../constants/Baseurl";
import { FilterListContext } from "../../context/FiltersListContext";
import { NotificationContext } from "../../context/NotificationContext";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { CaseContext } from "../../context/CaseContext";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import CaseProjectsTab from "../../components/Cases/ProjectsTab/CaseProjectsTab";
import CaseSurveysQuestionDetails from "../../components/Cases/CaseSurveysQuestionDetails";
import CaseSurveysTab from "../../components/Cases/surveysTab/CaseSurveysTab";
import TechnicalSummary from "../../components/Cases/TechnicalSummaryTab/TechnicalSummary";
import Interaction from "../../components/Cases/IneractionTab/Interaction"

function CaseDetails() {
  const { pinnedObject } = usePinnedData();
  const { detailedCase, getCaseOnLanding } = useContext(CaseContext);
  const [data, setData] = useState(null);
  const { fetchUserDetails } = useContext(FilterListContext);
  const [selectedTab, setSelectedTab] = useState("Details");
  const [showSurveysListing, setShowSurveysListing] = React.useState("true");
  const [selectedSurveyId, setSelectedSurveyId] = React.useState(null);
  const [selectedSummaryId, setSelectedSummaryId] = React.useState(null);
  const handleSelectedSummaryId = (id) => {
    setSelectedSummaryId(id);
  }
  const [reminderStatusId, setReminderStatusId] = React.useState(null);
  const handleSelectedSurveyId = (id) => {
    setSelectedSurveyId(id);
  };
  const [pinStates, setPinStates] = useState({
    "All Cases": false,
    "Recently Viewed": false,
  });

  const arr = [
    // { name: "Summary", isAuth: useHasAccessToFeature("F034", "P000000003") },
    // { name: "Details", isAuth: useHasAccessToFeature("F034", "P000000003") },
    { name: "Projects", isAuth: useHasAccessToFeature("F035", "P000000003") },
    { name: "Surveys", isAuth: useHasAccessToFeature("F035", "P000000003") },
    { name: "Technical Summary", isAuth: useHasAccessToFeature("F035", "P000000003") },
    { name: "Interaction", isAuth: useHasAccessToFeature("F035", "P000000003") },
    // { name: "Documentation", isAuth: useHasAccessToFeature("F037", "P000000003"), },
  ];

  useEffect(() => {
    setSelectedTab("Projects");
  }, []);

  const handleShowSurveyDetails = () => {
    setShowSurveysListing(!showSurveysListing);
  };


  useEffect(() => {
    getCaseOnLanding();
  }, []);

  const isDownload = useHasAccessToFeature("F018", "P000000006");
  const isReUpload = useHasAccessToFeature("F018", "P000000002");

  useEffect(() => {
    const updatedPinStates = {
      "All Cases": pinnedObject.CASES === "ALL",
      "Recently Viewed": pinnedObject.CASES === "RV",
    };
    setPinStates(updatedPinStates);
  }, [pinnedObject.CASES]);

  const getReminderStatusId = (id) => {
    setReminderStatusId(id);
  };

  const updatePinState = async (newState) => {
    const newPinnedObject = {
      ...pinnedObject,
      CASES: newState,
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

      fetchUserDetails();
    } catch (error) {
      console.error(error);
    }
  };

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  useEffect(() => {
    const newState = Object.keys(pinStates).find(
      (key) => pinStates[key] === true
    );

    if (newState) {
      const newStateValue = newState === "All Cases" ? "ALL" : "RV";

      updatePinState(newStateValue)
        .then(() => {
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
        <Box
          sx={{
            width: "110%",
            display: "flex",
            flexDirection: "column",
            overflowX: "hidden",
          }}
        >
          <Paper
            sx={{
              boxShadow: "0px 3px 6px #0000001F",
              borderRadius: "20px",
              mb: 1,
            }}
          >
            <CaseInfoboxHeader
              head={data?.timesheetIdentifier}
              data={data}
              downloadPermission={isDownload}
              uploadPermission={isReUpload}
            />
            <CaseInfoboxTable info={data} />
          </Paper>
          {/* <CaseChevron /> */}
          <Box sx={{ display: "flex", gap: "20px", mb: 2, mt: 2 }}>
            <Paper
              sx={{
                borderRadius: "20px",
                width: "100%",
                boxShadow: "0px 3px 6px #0000001F",
              }}
            >
              <MainPanelHeader
                arr={arr}
                first={arr[0]?.name}
                onSelectedChange={handleSelectedTab}
                page={"survey-details"}
              />
              {useHasAccessToFeature("F035", "P000000003") &&
                selectedTab === "Projects" && (
                  <CaseProjectsTab company={detailedCase?.companyId} />
                )}
              {useHasAccessToFeature("F035", "P000000003") &&
                selectedTab === "Technical Summary" && (
                  <TechnicalSummary />
                )}
              {useHasAccessToFeature("F035", "P000000003") &&
                selectedTab === "Interaction" && (
                  <Interaction />
                )}
              {selectedTab === "Surveys" && (
                showSurveysListing ?
                  <CaseSurveysTab handleShowSurveyDetails={handleShowSurveyDetails} handleSelectedSurveyId={handleSelectedSurveyId} getReminderStatusId={getReminderStatusId} company={detailedCase?.companyId} /> :
                  <CaseSurveysQuestionDetails handleShowSurveyDetails={handleShowSurveyDetails} selectedSurveyId={selectedSurveyId} reminderStatusId={reminderStatusId} />
              )}

            </Paper>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default CaseDetails;
