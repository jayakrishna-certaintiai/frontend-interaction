import { Paper, Table, TableContainer } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import CustomPagination from "../../components/Common/CustomPagination";
import TableHeader2 from "../../components/Common/TableHeader2";
import TableIntro from "../../components/Common/TableIntro";
import ReconciliationTableBody from "../../components/Reconciliations/ReconciliationTableBody";
import { pinnedString } from "../../constants/PinnedString";
import { WorkbenchContext } from "../../context/WorkbenchContext";
import { parsePinnedString } from "../../utils/helper/ParsePinnedString";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";

const tableData = {
  columns: [
    "",
    "Workbench ID",
    "Revisions",
    "Timesheet",
    "Month",
    "Project",
    "Client",
    // "Project Manager",
    "Non R&D Hours",
    "R&D Hours",
    "Uncertain Hours",
    "Reconciled Hours",
  ],
  rows: [
    {
      id: 1,
      reconciliationId: "WR-0007564",
      revisions: "0",
      timesheet: "TS_Oct23",
      month: "Oct 2023",
      project: "Project 1",
      company: "Apple Inc.",
      projectManager: "Ezra Romero",
      nonRnD: "1321",
      RnD: "285",
      uncertainHrs: "26",
      reconciledHrs: "0",
    },
  ],
};

function Reconciliations() {
  const pinnedObject = parsePinnedString(pinnedString);
  const {
    workbenchData,
    fetchWorkbenchData,
    workbenchFilterState,
    setIsWorkbenchFilterApplied,
    currentState,
    setCurrentState,
  } = useContext(WorkbenchContext);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [currentPinState, setCurrentPinState] = useState(false);

  const totalPages = Math.ceil(workbenchData?.length / itemsPerPage);

  const appliedFilters = {
    Clients: workbenchFilterState.company,
    Projects: workbenchFilterState.project,
    Timesheet: workbenchFilterState.timesheet,
    Month: workbenchFilterState.monthName,
  };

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

  useEffect(() => {
    setCurrentState(
      pinnedObject?.WB === "ALL"
        ? "All Workbench"
        : pinnedObject?.WB === "OPEN"
        ? "Open Workbench"
        : "Closed Workbench"
    );
  }, []);
  
  useEffect(() => {
    const shouldFetchWithFilters =
      workbenchFilterState.companyId.length > 0 ||
      workbenchFilterState.projectId.length > 0 ||
      workbenchFilterState.monthName !== "" ||
      workbenchFilterState.timesheetId.length > 0;
    if (shouldFetchWithFilters) {
      let options = {
        ...(workbenchFilterState.companyId.length > 0 && {
          companyId: workbenchFilterState.companyId,
        }),
        ...(workbenchFilterState.projectId.length > 0 && {
          projectId: workbenchFilterState.projectId,
        }),
        ...(workbenchFilterState.timesheetId.length > 0 && {
          timesheetId: workbenchFilterState.timesheetId,
        }),
        ...(workbenchFilterState.monthName !== "" && {
          timesheetMonth: [workbenchFilterState.monthName],
        }),
      };
      fetchWorkbenchData(options);
    } else {
      fetchWorkbenchData();
    }
  }, [currentState]);

  const applyFiltersAndFetch = (filters) => {
    if (areFiltersApplied(appliedFilters)) {
      fetchWorkbenchData(filters);
      setIsWorkbenchFilterApplied(true);
    } else {
      toast.error("Please select at least one filter.");
    }
  };

  const handleSearch = (input) => {
    setSearch(input);
    // console.log(search)
  };

  useEffect(() => {
    if (workbenchData) {
      const filteredData = workbenchData?.filter(
        (task) =>
          task?.reconcileId?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.timesheetId?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          `${task?.timesheetMonth} ${task?.timesheetYear}`
            ?.toLowerCase()
            ?.includes(search?.toLowerCase()) ||
          task?.reconcileRevision?.toString()?.includes(search)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
      setCurrentPage(1);
    }
  }, [workbenchData, search]);

  const handleSelectedHeaderItem = (item) => {
    setCurrentState(item);
  };

  const handlePinChange = (isPinned) => {
    setCurrentPinState(isPinned);
  };

  const isSearch = useHasAccessToFeature("F030", "P000000009");

  return (
    <>
      {useHasAccessToFeature("F030", "P000000008") && (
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
          }}
        >
          <TableIntro
            heading={
              pinnedObject?.WB === "ALL"
                ? "All Workbench"
                : pinnedObject?.WB === "OPEN"
                ? "Open Workbench"
                : "Closed Workbench"
            }
            page={"workbench"}
            totalItems={filteredRows?.length || 0}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
            // onUploadClick={handleUploadClick}
            onSearch={handleSearch}
            items={["All Workbench", "Open Workbench", "Close Workbench"]}
            onSelectedItem={handleSelectedHeaderItem}
            onPinChange={handlePinChange}
            onApplyFilters={applyFiltersAndFetch}
            appliedFilters={appliedFilters}
            searchPermission={isSearch}
          />
          <TableContainer>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHeader2 tableData={tableData} />
              <ReconciliationTableBody
                data={currentData}
                currentPage={currentPage}
                itemsPerPage={itemsPerPage}
              />
            </Table>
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

export default Reconciliations;
