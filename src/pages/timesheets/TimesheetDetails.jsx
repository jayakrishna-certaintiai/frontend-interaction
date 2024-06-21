import {
  Box,
  CircularProgress,
  Paper,
  Table,
  TableContainer,
  TablePagination,
} from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import SearchboxBody from "../../components/Common/SearchboxBody";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import usePinnedData from "../../components/CustomHooks/usePinnedData";
import PanelHeader from "../../components/Timesheets/MainPanel/PanelHeader";
import PanelTableBody from "../../components/Timesheets/MainPanel/PanelTableBody";
import PanelTableHeader from "../../components/Timesheets/MainPanel/PanelTableHeader";
import TimesheetInfoboxHeader from "../../components/Timesheets/TimesheetInfoboxHeader";
import TimesheetInfoboxTable from "../../components/Timesheets/TimesheetsInfoboxTable";
import { BaseURL } from "../../constants/Baseurl";
import { FilterListContext } from "../../context/FiltersListContext";
import { NotificationContext } from "../../context/NotificationContext";
import { TimesheetContext } from "../../context/TimesheetContext";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { updateTimeDifference } from "../../utils/helper/UpdateTimeDifference";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import TimesheetProject from "../../components/Timesheets/TimesheetProject";

const fieldMapping = {
  Field0: "companyName",
  Field1: "timesheetIdentifier",
};

const tableData = {
  columns: [
    "Task Date",
    "Project ID",
    "Task Description",
    "Employee",
    "R&D Classification",
    "Hourly Rate",
    "Task Effort(Hrs)",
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

function TimesheetDetails() {
  const { pinnedObject } = usePinnedData();
  const {
    fetchTimesheets,
    timesheetFilterState,
    timesheets,
    setCurrentState,
    currentState,
  } = useContext(TimesheetContext);
  const [Tsdata, setTsData] = useState(null);
  const [data, setData] = useState(null);
  const [timesheetData, setTimesheetData] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  const [page, setPage] = useState(0); // New state for current page
  const [itemsPerPage, setItemsPerPage] = useState(10); // New state for items per page
  // const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(10);
  const [isLoading, setisLoading] = useState(false);
  const { fetchUserDetails } = useContext(FilterListContext);
  const [pinStates, setPinStates] = useState({
    "All Timesheets": false,
    "Recently Viewed": false,
  });
  const [selectedTab, setSelectedTab] = useState("Projects");

  const arr = [
    { name: "Projects", isAuth: useHasAccessToFeature("F014", "P000000003") },
    { name: "Tasks", isAuth: useHasAccessToFeature("F015", "P000000003") },
  ];

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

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
  }, [data, page, itemsPerPage]);

  const fetchTimesheetDetails = async (timesheetId) => {
    const companyId = data?.companyId;
    const apiUrl = `${BaseURL}/api/v1/timesheets/${localStorage.getItem(
      "userid"
    )}/${companyId}/${timesheetId}/get-timesheet-details?page=${page}&limit=${itemsPerPage}`;

    setisLoading(true);
    try {
      const response = await axios.get(apiUrl);

      setTimesheetData(response.data.data?.tasks);
      setTotalPages(response.data.data?.totalCount / itemsPerPage);
      setTotalCount(response.data.data?.totalCount);
    } catch (error) {
      console.error("Error:", error.message);
    }
    setisLoading(false);
  };

  const handleSelectedItem = async (selectedItemData) => {
    if (selectedItemData?.timesheetId !== data?.timesheetId) {
      setData(selectedItemData);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setItemsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleChangeItemsPerPage = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    // setPage(1);
  };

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
  }, [timesheetData, searchInput, timesheets, search]);

  useEffect(() => {
    const timeDifference = updateTimeDifference(Tsdata, "uploadedOn");
    setLatestUpdateTime(timeDifference);
  }, [Tsdata]);

  const { updateAlertCriteria } = useContext(NotificationContext);

  useEffect(() => {
    const pageName = "timesheet";
    const relationId = timesheetId;

    updateAlertCriteria(pageName, relationId);

    return () => updateAlertCriteria(null, null);
  }, [timesheetId]);

  const appliedFilters = {
    Clients: timesheetFilterState.company,
    Month: timesheetFilterState.monthName,
    MinimumNonRnDHours: timesheetFilterState.nonRnDHours[0],
    MaximumNonRnDHours: timesheetFilterState.nonRnDHours[1],
    MinimumRnDHours: timesheetFilterState.rnDHours[0],
    MaximumRnDHours: timesheetFilterState.rnDHours[1],
    MinimumUncertainHours: timesheetFilterState.uncertainHours[0],
    MaximumUncertainHours: timesheetFilterState.uncertainHours[1],
    MinimumReconciledHours: timesheetFilterState.reconciledHours[0],
    MaximumReconciledHours: timesheetFilterState.reconciledHours[1],
  };

  useEffect(() => {
    setCurrentState(
      pinnedObject?.TIMESHEETS === "RV" ? "Recently Viewed" : "All Timesheets"
    );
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
          nonRnDHoursMin: timesheetFilterState.nonRnDHours[0],
        }),
        ...(timesheetFilterState.nonRnDHours && {
          nonRnDHoursMax: timesheetFilterState.nonRnDHours[1],
        }),
        ...(timesheetFilterState.rnDHours && {
          rnDHoursMin: timesheetFilterState.rnDHours[0],
        }),
        ...(timesheetFilterState.rnDHours && {
          rnDHoursMax: timesheetFilterState.rnDHours[1],
        }),
        ...(timesheetFilterState.uncertainHours && {
          uncertainHoursMin: timesheetFilterState.uncertainHours[0],
        }),
        ...(timesheetFilterState.uncertainHours && {
          uncertainHoursMax: timesheetFilterState.uncertainHours[1],
        }),
        ...(timesheetFilterState.reconciledHours && {
          reconciledHoursMin: timesheetFilterState.reconciledHours[0],
        }),
        ...(timesheetFilterState.reconciledHours && {
          reconciledHoursMax: timesheetFilterState.reconciledHours[1],
        }),
      };
      fetchTimesheets(timesheetOptions);
    } else {
      fetchTimesheets();
    }
  }, [currentState]);

  const applyFiltersAndFetch = (filters) => {
    if (areFiltersApplied(appliedFilters)) {
      fetchTimesheets(filters);
    } else {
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
  }, [pinnedObject.TIMESHEETS]);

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
        !newState["All Timesheets"] && !newState["Recently Viewed"];
      if (allFalse) {
        newState["All Timesheets"] = true;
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

  useEffect(() => {
    const newState = Object.keys(pinStates).find(
      (key) => pinStates[key] === true
    );

    if (newState) {
      const newStateValue = newState === "All Timesheets" ? "ALL" : "RV";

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
                : "All Timesheets"
            }
            onSearch={handleSearch}
            data={filteredData}
            latestUpdateTime={latestUpdateTime}
            items={["All Timesheets", "Recently Viewed"]}
            page="timesheet"
            onApplyFilters={applyFiltersAndFetch}
            searchPermission={useHasAccessToFeature("F018", "P000000009")}
            onSelectedItem={handleSelectedHeaderItem}
            isPinnedState={pinStates[currentState]}
            onPinClicked={() => togglePinState(currentState)}
          />
          <Box
            sx={{
              overflowY: "auto",
            }}
          >
            <SearchboxBody
              data={filteredData}
              fieldMapping={fieldMapping}
              onItemSelected={handleSelectedItem}
              page={"timesheet"}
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
              mb: 3,
            }}
          >
            <TimesheetInfoboxHeader
              head={data?.timesheetIdentifier}
              data={data}
              downloadPermission={isDownload}
              uploadPermission={isReUpload}
            />
            <TimesheetInfoboxTable info={data} />
          </Paper>
          <Paper
            sx={{
              boxShadow: "0px 3px 6px #0000001F",
              borderRadius: "20px 20px 3px 3px",
              mb: 3,
            }}
          >
            <PanelHeader
              data={data}
              onSearchInput={handleSearchInput}
              searchPermission={isSearchTask}
            />
            <MainPanelHeader
              arr={arr}
              first={arr?.[0]?.name}
              onSelectedChange={handleSelectedTab}
              selectedTab={selectedTab}
            />
            {useHasAccessToFeature("F024", "P000000008") &&
              selectedTab === "Projects" && (
                <>
                  <TimesheetProject
                    timesheetId={data?.timesheetId}
                    search={searchInput}
                  />
                </>
              )}
            {useHasAccessToFeature("F024", "P000000008") &&
              selectedTab === "Tasks" && (
                <>
                  <TableContainer sx={{ maxHeight: "60vh", overflow: "auto" }}>
                    <Table stickyHeader aria-label="sticky table">
                      <PanelTableHeader tableData={tableData} />
                      {!isLoading && <PanelTableBody filledRows={filteredRows} />}
                    </Table>
                    {isLoading && (
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          marginTop: "50px",
                          minHeight: "47vh",
                        }}
                      >
                        <CircularProgress sx={{ color: "#00A398" }} />
                      </div>
                    )}
                    {filteredRows.length === 0 && (
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          marginTop: "50px",
                          minHeight: "380px",
                        }}
                      >
                        No task found.
                      </div>
                    )}
                  </TableContainer>
                  <TablePagination
                    rowsPerPageOptions={[10, 50, 100, 200]}
                    component="div"
                    count={totalCount}
                    rowsPerPage={itemsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                  />
                </>
              )}
          </Paper>
        </Box>
      </Box>
    </>
  );
}

export default TimesheetDetails;
