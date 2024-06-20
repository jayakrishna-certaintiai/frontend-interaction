import { Table, TableContainer } from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import TableHeader from "../Common/TableHeader";
import ProjectsTableBody from "../Projects/ProjectsTableBody";
import CustomPagination from "../Common/CustomPagination";
import { ProjectContext } from "../../context/ProjectContext";

const tableData = {
  columns: [
    "Project Name",
    "Project ID",
    "Company",
    "Portfolio",
    "Accounting Year",
    "Project Manager",
    "Total Expense",
    "R&D Expense",
    "Description",
  ],
};

function TimesheetProject({ timesheetId,search }) {
  const {
    projects,
    fetchProjects,
    projectFilterState,
  } = useContext(ProjectContext);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);

  useEffect(() => {
    const shouldFetchWithFiltersProjects =
      projectFilterState.companyId.length > 0 ||
      projectFilterState.portfolioId.length > 0 ||
      projectFilterState.accountingYear.length > 0;
    if (shouldFetchWithFiltersProjects) {
      let options = {
        ...(projectFilterState.companyId.length > 0 && {
          companyId: projectFilterState.companyId,
        }),
        ...(projectFilterState.portfolioId.length > 0 && {
          portfolioId: projectFilterState.portfolioId,
        }),
        ...(projectFilterState.accountingYear.length > 0 && {
          accountingYear: projectFilterState.accountingYear,
        }),
      };
      fetchProjects(options);
    } else {
      fetchProjects();
    }
  }, []);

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

  while (currentData?.length < itemsPerPage) {
    currentData?.push({});
  }

//   const handleSearch = (input) => {
//     setSearch(input);
//   };

  useEffect(() => {
    if (projects) {
      const filteredData = projects?.filter(
        (task) =>
          task?.projectName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.projectId?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task.firstName?.toLowerCase().includes(search.toLowerCase()) ||
          task.lastName?.toLowerCase().includes(search.toLowerCase()) ||
          task.middleName?.toLowerCase().includes(search.toLowerCase()) ||
          task.companyName?.toLowerCase().includes(search.toLowerCase()) ||
          task?.description?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyId?.toString()?.includes(search) ||
          task?.accountingYear?.toString()?.includes(search) ||
          task?.TotalExpense?.toString()?.includes(search) ||
          task?.RnDExpenseCumulative?.toString()?.includes(search)
      );
      setFilteredRows(filteredData);
      setCurrentPage(1);
    }
  }, [projects, search]);

  return (
    <>
      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHeader tableData={tableData} />
          <ProjectsTableBody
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
      />
      <Toaster />
    </>
  );
}

export default TimesheetProject;
