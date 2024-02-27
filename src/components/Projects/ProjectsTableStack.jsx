import { Table, TableContainer } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { ClientContext } from "../../context/ClientContext";
import { ProjectContext } from "../../context/ProjectContext";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import CustomPagination from "../Common/CustomPagination";
import TableHeader from "../Common/TableHeader";
import TableIntro from "../Common/TableIntro";
import ProjectModal from "./ProjectModal";
import ProjectsTableBody from "./ProjectsTableBody";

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

function ProjectsTableStack({ latestUpdateTime }) {
  const {
    projects,
    fetchProjects,
    projectFilterState,
    setIsProjectFilterApplied,
  } = useContext(ProjectContext);
  const { clientData, fetchClientData } = useContext(ClientContext);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);

  const appliedFilters = {
    Clients: projectFilterState.company,
    Projects: projectFilterState.project,
    AccountingYear: projectFilterState.accYear,
  };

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

  const applyFiltersAndFetch = (filters) => {
    if (areFiltersApplied(appliedFilters)) {
      fetchProjects(filters);
      // setIsProjectFilterApplied(true);
    } else {
      alert("Please select at least one filter before applying.");
    }
  };

  useEffect(() => {
    fetchClientData();
  }, []);

  const totalPages = Math.ceil(filteredRows?.length / itemsPerPage);

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1); // Reset to first page when items per page changes
  };

  const currentData = filteredRows?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  while (currentData?.length < itemsPerPage) {
    currentData?.push({}); // Push an empty object or a placeholder object
  }

  const handleUploadClick = () => {
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const handleSearch = (input) => {
    setSearch(input);
    console.log(search);
  };

  useEffect(() => {
    if (projects) {
      const filteredData = projects?.filter(
        (task) =>
          task?.projectName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.projectId?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task.firstName.toLowerCase().includes(search.toLowerCase()) ||
          task.lastName.toLowerCase().includes(search.toLowerCase()) ||
          task.middleName.toLowerCase().includes(search.toLowerCase()) ||
          task.companyName.toLowerCase().includes(search.toLowerCase()) ||
          task?.description?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyId?.toString()?.includes(search) ||
          task?.accountingYear?.toString()?.includes(search) ||
          task?.TotalExpense?.toString()?.includes(search) ||
          task?.RnDExpenseCumulative?.toString()?.includes(search)
        // Add more conditions as needed TotalExpense RnDExpenseCumulative
      );
      setFilteredRows(filteredData);
      setCurrentPage(1);
    }
  }, [projects, search]);
  return (
    <>
      <TableIntro
        heading={"All Projects"}
        btnName={"New Project"}
        page={"project"}
        data={projects}
        totalItems={filteredRows?.length || 0}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        onUploadClick={handleUploadClick}
        onSearch={handleSearch}
        items={["All Projects", "Recently Viewed"]}
        latestUpdateTime={latestUpdateTime}
        documentClientData={clientData}
        onApplyFilters={applyFiltersAndFetch}
        appliedFilters={appliedFilters}
      />
      <ProjectModal
        open={modalOpen}
        getData={fetchProjects}
        handleClose={handleModalClose}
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
    </>
  );
}

export default ProjectsTableStack;
