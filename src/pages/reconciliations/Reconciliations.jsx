import React, { useState, useEffect } from "react";
import { Paper, Table, TableContainer } from "@mui/material";
import TableHeader2 from "../../components/Common/TableHeader2";
import TableIntro from "../../components/Common/TableIntro";
import ReconciliationTableBody from "../../components/Reconciliations/ReconciliationTableBody";
import CustomPagination from "../../components/Common/CustomPagination";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import { parsePinnedString } from "../../utils/helper/ParsePinnedString";
import { pinnedString } from "../../constants/PinnedString";

const tableData = {
  columns: [
    "S.No.",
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
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [currentPinState, setCurrentPinState] = useState(false);
  const [currentState, setCurrentState] = useState(
    pinnedObject?.WB === "ALL"
      ? "All Workbench"
      : pinnedObject?.WB === "OPEN"
      ? "Open Workbench"
      : "Closed Workbench"
  );

  const totalPages = Math.ceil(data?.length / itemsPerPage);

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
    let queryString;
    if (currentState === "All Workbench") {
      queryString = "";
    } else if (currentState === "Open Workbench") {
      queryString = "reconcileStatus=['Open']";
    } else {
      queryString = "reconcileStatus=['Closed']";
    }
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/reconciliations/001/1/get-reconciliations?${queryString}`
        );
        console.log(response.data.data);
        setData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [currentState]);

  const handleSearch = (input) => {
    setSearch(input);
    // console.log(search)
  };

  useEffect(() => {
    if (data) {
      const filteredData = data?.filter(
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
  }, [data, search]);

  const handleSelectedHeaderItem = (item) => {
    setCurrentState(item);
  };

  const handlePinChange = (isPinned) => {
    setCurrentPinState(isPinned);
  };

  return (
    <>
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
          page={"reconciliation"}
          totalItems={filteredRows?.length || 0}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          // onUploadClick={handleUploadClick}
          onSearch={handleSearch}
          items={["All Workbench", "Open Workbench", "Close Workbench"]}
          onSelectedItem={handleSelectedHeaderItem}
          onPinChange={handlePinChange}
        />
        <TableContainer
        // sx={{
        //   scrollbarWidth: "none",
        //   msOverflowStyle: "none",
        //   "&::-webkit-scrollbar": {
        //     display: "none",
        //   },
        // }}
        >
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
    </>
  );
}

export default Reconciliations;
