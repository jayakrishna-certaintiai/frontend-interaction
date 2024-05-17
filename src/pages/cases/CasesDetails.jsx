import {
  Box,
  CircularProgress,
  Paper,
  Table,
  TableContainer,
} from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import SearchboxBody from "../../components/Common/SearchboxBody";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import usePinnedData from "../../components/CustomHooks/usePinnedData";
import CaseInfoboxHeader from "../../components/Cases/CasesInfoboxHeader";
import CaseInfoboxTable from "../../components/Cases/CasesInfoboxTable";
import { BaseURL } from "../../constants/Baseurl";
import { FilterListContext } from "../../context/FiltersListContext";
import { NotificationContext } from "../../context/NotificationContext";
import { TimesheetContext } from "../../context/TimesheetContext";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { updateTimeDifference } from "../../utils/helper/UpdateTimeDifference";
import { CaseContext } from "../../context/CaseContext";
import CustomPagination from "../../components/Common/CustomPagination";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import DetailsTab from "../../components/ContactDetails/DetailsTab";
import ProjectsTab from "../../components/ContactDetails/ProjectsTab";
import Salary from "../../components/ContactDetails/Salary";
// import CaseSurveysTab from "../../components/Cases/CaseSurveysTab";
import CaseChevron from "../../components/Cases/MainPanel/CaseChevron";
import CaseProjectsTab from "../../components/Cases/ProjectsTab/CaseProjectsTab";
import PrimaryContactModal from "../../components/Cases/ContactTab/PrimaryContactModal";
import CaseContactTab from "../../components/Cases/ContactTab/CaseContactTab";
import AddDataModal from "../../components/Cases/ContactTab/AddDataModal";
import CaseSurveysQuestionDetails from "../../components/Cases/CaseSurveysQuestionDetails";
// import CaseSurveysTab from "../../components/Cases/CaseSurveysTab";
import CaseSurveysTab2 from "../../components/Cases/surveysTab/CaseDetrailQuestionsTab";
import CaseSurveysTab from "../../components/Cases/surveysTab/CaseSurveysTab";
// import CaseSurveysTab2 from "../../components/Cases/surveysTab/CaseDetrailQuestionsTab";

const caseSurveysTabData = [
  {
    surveyId: "SV0001",
    status: "Initiated",
    sentBy: "Pushpa",
    sendDate: "26/06/2024",
    respondedBy: "Prabhu",
    responseDate: "28/06/2024",
    version: "V0.1",
  },
  {
    surveyId: "SV0002",
    status: "Initiated",
    sentBy: "Kumar",
    sendDate: "26/06/2024",
    respondedBy: "Prabhu",
    responseDate: "29/06/2024",
    version: "V0.1",
  },
  {
    surveyId: "SV0002",
    status: "Initiated",
    sentBy: "Kumar",
    sendDate: "26/06/2024",
    respondedBy: "Prabhu",
    responseDate: "29/06/2024",
    version: "V0.1",
  },
  {
    surveyId: "SV0002",
    status: "Initiated",
    sentBy: "Kumar",
    sendDate: "26/06/2024",
    respondedBy: "Prabhu",
    responseDate: "29/06/2024",
    version: "V0.1",
  },
  {
    surveyId: "SV0002",
    status: "Initiated",
    sentBy: "Kumar",
    sendDate: "26/06/2024",
    respondedBy: "Prabhu",
    responseDate: "29/06/2024",
    version: "V0.1",
  },
  {
    surveyId: "SV0002",
    status: "Initiated",
    sentBy: "Kumar",
    sendDate: "26/06/2024",
    respondedBy: "Prabhu",
    responseDate: "29/06/2024",
    version: "V0.1",
  },
  {
    surveyId: "SV0002",
    status: "Initiated",
    sentBy: "Kumar",
    sendDate: "26/06/2024",
    respondedBy: "Prabhu",
    responseDate: "29/06/2024",
    version: "V0.1",
  },
];

const fieldMapping = {
  Field0: "companyName",
  Field1: "caseCode",
  // Field2: "countryName",
  // Field3: "countryName",
};

const tableData = {
  columns: [
    "Task Date",
    "Project ID",
    "Task Description",
    "Employee",
    "R&D Classification",
    "Hourly Rate",
    "Task Effort",
    "Total Expense",
    "R&D Expense",
    "Created By",
    "Created Time",
    "Modified By",
    "Modified Time",
    "Task ID",
  ],
  rows: [
    {
      id: 1,
      taskDate: "12/10/2023",
      taskID: "43568",
      taskDesc: "Task Description",
      employee: "Ezra Romero",
      rndClassification: "R&D",
      hourlyRate: "$ 70.00",
      taskEffort: "8.00",
      totalExpense: "$ 560.00",
      rndExpense: "$ 560.00",
    },
  ],
};

function CaseDetails() {
  const { pinnedObject } = usePinnedData();
  const {
    fetchTimesheets,
    timesheetFilterState,
    timesheets,
    setCurrentState,
    currentState,
  } = useContext(TimesheetContext);
  const { getAllCases, caseData, detailedCase } = useContext(CaseContext);
  const [ Tsdata, setTsData ] = useState(null);
  const [ allCaseData, setAllCaseData ] = React.useState([]);
  const [ data, setData ] = useState(null);
  const [ timesheetData, setTimesheetData ] = useState(null);
  const [ searchInput, setSearchInput ] = useState("");
  const [ search, setSearch ] = useState("");
  const [ filteredRows, setFilteredRows ] = useState([]);
  const [ filteredData, setFilteredData ] = useState([]);
  const [ latestUpdateTime, setLatestUpdateTime ] = useState("Just now");
  const [ page, setPage ] = useState(1); // New state for current page
  const [ itemsPerPage, setItemsPerPage ] = useState(10); // New state for items per page
  const [ totalPages, setTotalPages ] = useState(0);
  const [ isLoading, setisLoading ] = useState(false);
  const { fetchUserDetails } = useContext(FilterListContext);
  const [ selectedTab, setSelectedTab ] = useState("Details");
  const [ showSurveysListing, setShowSurveysListing ] = React.useState("true");
  const [ pinStates, setPinStates ] = useState({
    "All Timesheets": false,
    "Recently Viewed": false,
  });
  const [ currentPage, setCurrentPage ] = useState(1);
  // const [ itemsPerPage, setItemsPerPage ] = useState(20);
  const arr = [
    { name: "Summary", isAuth: useHasAccessToFeature("F034", "P000000003") },
    { name: "Details", isAuth: useHasAccessToFeature("F034", "P000000003") },
    { name: "Projects", isAuth: useHasAccessToFeature("F035", "P000000003") },
    { name: "Surveys", isAuth: useHasAccessToFeature("F035", "P000000003") },
    {
      name: "Contacts",
      isAuth: useHasAccessToFeature("F036", "P000000003"),
    },
    {
      name: "Documentation",
      isAuth: useHasAccessToFeature("F037", "P000000003"),
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/timesheets/${localStorage.getItem(
            "userid"
          )}/1/timesheet-logs`
        );
        setTsData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const timesheetId = data?.timesheetId;
  useEffect(() => {
    if (data) {
      fetchTimesheetDetails(timesheetId);
    }
  }, [ data, page, itemsPerPage ]);

  const fetchTimesheetDetails = async (timesheetId) => {
    const companyId = data?.companyId;
    const apiUrl = `${BaseURL}/api/v1/timesheets/${localStorage.getItem(
      "userid"
    )}/${companyId}/${timesheetId}/get-timesheet-details?page=${page}&limit=${itemsPerPage}`;

    setisLoading(true);
    try {
      const response = await axios.get(apiUrl);
      console.log(response.data.data.tasks);
      setTimesheetData(response.data.data?.tasks);
      setTotalPages(response.data.data?.totalCount || 50);
    } catch (error) {
      console.error("Error:", error.message);
    }
    setisLoading(false);
  };

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1);
  };

  const handleShowSurveyListing = () => {
    setShowSurveysListing(!showSurveysListing);
  }

  const handleSelectedItem = async (selectedItemData) => {
    if (selectedItemData?.timesheetId !== data?.timesheetId) {
      setData(selectedItemData);
    }
  };

  // const handleChangePage = (newPage) => {
  //   setPage(newPage);
  // };

  // const handleChangeItemsPerPage = (newItemsPerPage) => {
  //   setItemsPerPage(newItemsPerPage);
  //   // setPage(1);
  // };

  const handleSearchInput = (input) => {
    setSearchInput(input);
  };

  const handleSearch = (input) => {
    setSearch(input);
  };

  useEffect(() => {
    if (timesheetData) {
      const filteredData = timesheetData?.filter(
        (task) =>
          task?.taskDescription
            ?.toLowerCase()
            ?.includes(searchInput?.toLowerCase()) ||
          // task.employee.toLowerCase().includes(searchInput.toLowerCase()) ||
          task?.taskClassification
            ?.toLowerCase()
            ?.includes(searchInput?.toLowerCase()) ||
          task?.taskId?.toString()?.includes(searchInput)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
    }
    if (timesheets) {
      const filteredData = timesheets?.filter(
        (task) =>
          task?.timesheetId?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyId?.toString()?.includes(search)
        // Add more conditions as needed
      );
      setFilteredData(filteredData);
    }
  }, [ timesheetData, searchInput, timesheets, search ]);

  useEffect(() => {
    const timeDifference = updateTimeDifference(Tsdata, "uploadedOn");
    setLatestUpdateTime(timeDifference);
  }, [ Tsdata ]);

  const { updateAlertCriteria } = useContext(NotificationContext);

  useEffect(() => {
    const pageName = "timesheet";
    const relationId = timesheetId;

    updateAlertCriteria(pageName, relationId);

    return () => updateAlertCriteria(null, null);
  }, [ timesheetId ]);

  const appliedFilters = {
    Clients: timesheetFilterState.company,
    Month: timesheetFilterState.month,
    MinimumNonRnDHours: timesheetFilterState.nonRnDHours[ 0 ],
    MaximumNonRnDHours: timesheetFilterState.nonRnDHours[ 1 ],
    MinimumRnDHours: timesheetFilterState.rnDHours[ 0 ],
    MaximumRnDHours: timesheetFilterState.rnDHours[ 1 ],
    MinimumUncertainHours: timesheetFilterState.uncertainHours[ 0 ],
    MaximumUncertainHours: timesheetFilterState.uncertainHours[ 1 ],
    MinimumReconciledHours: timesheetFilterState.reconciledHours[ 0 ],
    MaximumReconciledHours: timesheetFilterState.reconciledHours[ 1 ],
  };

  useEffect(function () {
    setCurrentState(
      pinnedObject?.TIMESHEETS === "RV" ? "Recently Viewed" : "All Timesheets"
    );
  }, []);

  useEffect(() => {
    const fetchCaseData = async () => {
      const allCases = await getAllCases();
      setAllCaseData(allCases);
      console.log(allCases);
    };
    fetchCaseData();
  }, []);

  useEffect(() => {
    const shouldFetchWithFiltersTimesheet =
      timesheetFilterState.companyId.length > 0;
    if (shouldFetchWithFiltersTimesheet) {
      let timesheetOptions = {
        ...(timesheetFilterState.companyId.length > 0 && {
          client: timesheetFilterState.companyId,
        }),
        ...(timesheetFilterState.month.length > 0 && {
          month: timesheetFilterState.month,
        }),
        ...(timesheetFilterState.nonRnDHours && {
          nonRnDHoursMin: timesheetFilterState.nonRnDHours[ 0 ],
        }),
        ...(timesheetFilterState.nonRnDHours && {
          nonRnDHoursMax: timesheetFilterState.nonRnDHours[ 1 ],
        }),
        ...(timesheetFilterState.rnDHours && {
          rnDHoursMin: timesheetFilterState.rnDHours[ 0 ],
        }),
        ...(timesheetFilterState.rnDHours && {
          rnDHoursMax: timesheetFilterState.rnDHours[ 1 ],
        }),
        ...(timesheetFilterState.uncertainHours && {
          uncertainHoursMin: timesheetFilterState.uncertainHours[ 0 ],
        }),
        ...(timesheetFilterState.uncertainHours && {
          uncertainHoursMax: timesheetFilterState.uncertainHours[ 1 ],
        }),
        ...(timesheetFilterState.reconciledHours && {
          reconciledHoursMin: timesheetFilterState.reconciledHours[ 0 ],
        }),
        ...(timesheetFilterState.reconciledHours && {
          reconciledHoursMax: timesheetFilterState.reconciledHours[ 1 ],
        }),
      };
      fetchTimesheets(timesheetOptions);
    } else {
      fetchTimesheets();
    }
  }, [ currentState ]);

  const applyFiltersAndFetch = (filters) => {
    if (areFiltersApplied(appliedFilters)) {
      fetchTimesheets(filters);
    } else {
      console.log("Please select at least one filter.");
    }
  };

  const isDownload = useHasAccessToFeature("F018", "P000000006");
  const isSearchTask = useHasAccessToFeature("F024", "P000000009");
  const isReUpload = useHasAccessToFeature("F018", "P000000002");

  const handleSelectedHeaderItem = (item) => {
    setCurrentState(item);
  };

  useEffect(() => {
    const updatedPinStates = {
      "All Timesheets": pinnedObject.TIMESHEETS === "ALL",
      "Recently Viewed": pinnedObject.TIMESHEETS === "RV",
    };
    setPinStates(updatedPinStates);
  }, [ pinnedObject.TIMESHEETS ]);

  const togglePinState = (selectedHeading) => {
    setPinStates((prevStates) => {
      const resetStates = Object.keys(prevStates).reduce((acc, key) => {
        acc[ key ] = false;
        return acc;
      }, {});

      const newState = {
        ...resetStates,
        [ selectedHeading ]: !prevStates[ selectedHeading ],
      };

      const allFalse =
        !newState[ "All Timesheets" ] && !newState[ "Recently Viewed" ];
      if (allFalse) {
        newState[ "All Timesheets" ] = true;
      }

      return newState;
    });
  };

  const updatePinState = async (newState) => {
    const newPinnedObject = {
      ...pinnedObject,
      TIMESHEETS: newState,
    };

    const pinString = Object.entries(newPinnedObject)
      .map(([ key, value ]) => `${key}:${value}`)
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
  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  useEffect(() => {
    const newState = Object.keys(pinStates).find(
      (key) => pinStates[ key ] === true
    );

    if (newState) {
      const newStateValue = newState === "All Timesheets" ? "ALL" : "RV";

      updatePinState(newStateValue)
        .then(() => {
          console.log(`Pin state updated to ${newStateValue}`);
        })
        .catch((error) => {
          console.error("Failed to update pin state:", error);
        });
    }
  }, [ pinStates ]);

  return (
    <>
      <Box
        sx={{ display: "flex", width: "98%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          sx={{
            boxShadow: "0px 3px 6px #0000001F",
            display: "flex",
            // flex: 1,
            width: "23%",
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "hidden", // Set overflow to hidden for the main container
          }}
        >
          <SearchboxHeader
            type={
              pinnedObject?.TIMESHEETS === "RV"
                ? "Recently Viewed"
                : "All Cases"
            }
            onSearch={handleSearch}
            data={caseData}
            latestUpdateTime={latestUpdateTime}
            items={[ "All Cases", "Recently Viewed" ]}
            page="cases"
            onApplyFilters={applyFiltersAndFetch}
            searchPermission={useHasAccessToFeature("F018", "P000000009")}
            onSelectedItem={handleSelectedHeaderItem}
            isPinnedState={pinStates[ currentState ]}
            onPinClicked={() => togglePinState(currentState)}
          />
          <Box
            sx={{
              overflowY: "auto",
            }}
          >
            <SearchboxBody
              data={allCaseData}
              fieldMapping={fieldMapping}
              onItemSelected={handleSelectedItem}
              page={"cases"}
            />
          </Box>
        </Paper>

        <Box
          sx={{
            width: "77%",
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
            {/* <PrimaryContactModal /> */}
          </Paper>
          <CaseChevron />
          <Box sx={{ display: "flex", gap: "20px", mb: 2, mt: 2 }}>
            <Paper
              sx={{
                borderRadius: "20px",
                width: "66%",
                boxShadow: "0px 3px 6px #0000001F",
              }}
            >
              <MainPanelHeader
                arr={arr}
                first={arr[ 0 ]?.name}
                onSelectedChange={handleSelectedTab}
                page={"survey-details"}
              />
              {useHasAccessToFeature("F034", "P000000003") &&
                selectedTab === "Summary" && (
                  <DetailsTab
                  // data={contactDetails}
                  // latestUpdateTime={latestDetailUpdateTime}
                  // modifiedBy={contactDetails?.modifiedBy}
                  // getAllData={fetchContactData}
                  />
                )}
              {useHasAccessToFeature("F034", "P000000003") &&
                selectedTab === "Details" && (
                  <DetailsTab
                  // data={contactDetails}
                  // latestUpdateTime={latestDetailUpdateTime}
                  // modifiedBy={contactDetails?.modifiedBy}
                  // getAllData={fetchContactData}
                  />
                )}
              {useHasAccessToFeature("F035", "P000000003") &&
                selectedTab === "Projects" && (
                  <CaseProjectsTab company={detailedCase?.companyId} />
                )}
              {useHasAccessToFeature("F036", "P000000003") &&
                selectedTab === "Surveys" && (
                  //   <RndExpenseTab
                  //   // data={contactRnd}
                  //   // modifiedBy={contactRnd?.modifiedBy}
                  //   // latestUpdateTime={latestRnDUpdateTime?.difference}
                  // />
                  showSurveysListing ?
                    <CaseSurveysTab data={caseSurveysTabData} handleShowSurveyListing={handleShowSurveyListing} /> :
                    <CaseSurveysQuestionDetails handleShowSurveyListing={handleShowSurveyListing} />
                )}
              {/* <CaseSurveyListing */}
              {useHasAccessToFeature("F035", "P000000003") &&
                selectedTab === "Contacts" && (
                  <CaseContactTab company={detailedCase?.companyId} />
                )}
              {useHasAccessToFeature("F037", "P000000003") &&
                selectedTab === "Documentation" && (
                  <Salary
                  // data={contactSalary}
                  // modifiedBy={contactSalary?.modifiedBy}
                  // latestUpdateTime={latestSalaryUpdateTime}
                  />
                )}
              {/* <CustomPagination
                currentPage={currentPage}
                totalPages={totalPages}
                changePage={handleChangePage}
                changeItemsPerPage={handleChangeItemsPerPage}
                minRows={20}
              /> */}
            </Paper>
            <Paper
              sx={{
                borderRadius: "20px",
                width: "34%",
                height: "70vh",
                boxShadow: "0px 3px 6px #0000001F",
              }}
            >
              {/* <SidePanelHeader type="contacts" id={contactId} /> */}
            </Paper>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default CaseDetails;
