import { CircularProgress, Paper, Table, TableContainer } from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import CustomPagination from "../../components/Common/CustomPagination";
import TableHeader from "../../components/Common/TableHeader";
import TableIntro from "../../components/Common/TableIntro";
import CasesTableBody from "../../components/Cases/CasesTableBody";
import { BaseURL } from "../../constants/Baseurl";
import { updateTimeDifference } from "../../utils/helper/UpdateTimeDifference";
// import { AuthContext } from "../../context/AuthProvider";
import toast, { Toaster } from "react-hot-toast";
import usePinnedData from "../../components/CustomHooks/usePinnedData";
import { FilterListContext } from "../../context/FiltersListContext";
import { TimesheetContext } from "../../context/TimesheetContext";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import CaseModalForm from "../../components/Cases/CaseModalForm";
import FormatDatetime from "../../utils/helper/FormatDatetime";
import { CaseContext } from "../../context/CaseContext";

const tableData = {
  columns: [
    "Case Code",
    "Status",
    "Case type",
    "Client",
    "Location",
    "Primary Contact",
    " Case Role",
    "Primary Contact Email Address",
    "Case Owner",
    "Created On",
  ],
};

function Cases() {
  const { pinnedObject } = usePinnedData();
  const {
    timesheets,
    fetchTimesheets,
    timesheetFilterState,
    currentState,
    setCurrentState,
  } = useContext(TimesheetContext);
  const {
    getAllCases,
    caseData,
    handleSelectedCase,
    loading
  } = useContext(CaseContext);
  const { clientList, fetchUserDetails } = useContext(FilterListContext);
  const [ modalOpen, setModalOpen ] = useState(false);
  const [ currentPage, setCurrentPage ] = useState(1);
  const [ itemsPerPage, setItemsPerPage ] = useState(20);
  const [ search, setSearch ] = useState("");
  const [ filteredRows, setFilteredRows ] = useState([]);
  const [ latestUpdateTime, setLatestUpdateTime ] = useState("Just now");
  const [ pinStates, setPinStates ] = useState({
    "All Cases": false,
    "Recently Viewed": false,
  });

  const totalPages = Math.ceil(filteredRows?.length / itemsPerPage);

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1);
  };

  const currentData = filteredRows?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const placeholderRow = {};
  while (currentData?.length < itemsPerPage) {
    currentData.push(placeholderRow);
  }

  const handleUploadClick = () => {
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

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
  const applyFiltersAndFetch = (filters) => {
    if (areFiltersApplied(appliedFilters)) {
      fetchTimesheets(filters);
    } else {
      toast.error("Please select at least one filter.");
    }
  };


  useEffect(() => {
    getAllCases();
  }, []);



  useEffect(() => {
    const updatedPinStates = {
      "All Cases": pinnedObject.CASES === "ALL",
      "Recently Viewed": pinnedObject.CASES === "RV",
    };
    setPinStates(updatedPinStates);
  }, [ pinnedObject.CASES ]);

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

  const handleSearch = (input) => {
    setSearch(input);
  };

  useEffect(() => {
    if (caseData) {
      const filteredData = caseData?.filter(
        (task) =>
          task?.caseCode?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.primaryContactName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.primaryContactEmail?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.caseOwnerName?.toLowerCase()?.includes(search?.toLowerCase())
      );
      setFilteredRows(filteredData);
      setCurrentPage(1);
    }
  }, [ caseData, search ]);

  useEffect(() => {
    const timeDifference = updateTimeDifference(timesheets, "uploadedOn");
    setLatestUpdateTime(timeDifference);
  }, [ timesheets ]);

  const handleSelectedHeaderItem = (item) => {
    setCurrentState(item);
  };

  const isUpload = useHasAccessToFeature("F018", "P000000002");
  const isSearch = useHasAccessToFeature("F018", "P000000009");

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
        !newState[ "All Cases" ] && !newState[ "Recently Viewed" ];
      if (allFalse) {
        newState[ "All Cases" ] = true;
      }

      return newState;
    });
  };

  const updatePinState = async (newState) => {
    const newPinnedObject = {
      ...pinnedObject,
      CASES: newState,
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

  useEffect(() => {
    const newState = Object.keys(pinStates).find(
      (key) => pinStates[ key ] === true
    );

    if (newState) {
      const newStateValue = newState === "All Cases" ? "ALL" : "RV";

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
      {useHasAccessToFeature("F018", "P000000008") && (
        <Paper
          sx={{
            display: "flex",
            width: "98%",
            mx: "auto",
            mt: 2,
            flexDirection: "column",
            borderRadius: "20px",
            mb: 3,
            boxShadow: "0px 3px 6px #0000001F",
          }}>
          <TableIntro
            heading={
              pinnedObject?.CASES === "RV"
                ? "Recently Viewed"
                : "All Cases"
            }
            btnName={"Add Case"}
            page={"case"}
            totalItems={filteredRows?.length || 0}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
            onUploadClick={handleUploadClick}
            onSearch={handleSearch}
            latestUpdateTime={latestUpdateTime}
            items={[ "All Cases", "Recently Viewed" ]}
            onApplyFilters={applyFiltersAndFetch}
            appliedFilters={appliedFilters}
            createPermission={isUpload}
            searchPermission={isSearch}
            onSelectedItem={handleSelectedHeaderItem}
            isPinnedState={pinStates[ currentState ]}
            onPinClicked={() => togglePinState(currentState)}
          />
          <CaseModalForm
            open={modalOpen}
            handleClose={handleModalClose}
            clients={clientList}
            handleFetchAllCases={getAllCases}
          />
          <TableContainer sx={{height: "650px"}}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHeader tableData={tableData} />
              <CasesTableBody
                data={filteredRows}
                currentPage={currentPage}
                itemsPerPage={itemsPerPage}
              />
            </Table>
            {loading && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "50px",
                  minHeight: "380px",
                }}
              >
                <CircularProgress sx={{ color: "#00A398" }} />
              </div>
            )}
          </TableContainer>
          <CustomPagination
            currentPage={currentPage}
            totalPages={totalPages}
            changePage={handleChangePage}
            changeItemsPerPage={handleChangeItemsPerPage}
            minRows={20}
          />
        </Paper>
      )}
      <Toaster />
    </>
  );
}

export default Cases;
