import { Table, TableContainer } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { ProjectContext } from "../../context/ProjectContext";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import CustomPagination from "../Common/CustomPagination";
import TableHeader from "../Common/TableHeader";
import TableIntro from "../Common/TableIntro";
import ProjectModal from "./ProjectModal";
import ProjectsTableBody from "./ProjectsTableBody";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { pinnedObject } from "../../constants/PinnedString";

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

function ProjectsTableStack({ latestUpdateTime, recentlyViewed }) {
  const {
    projects,
    fetchProjects,
    projectFilterState,
    setCurrentState,
    currentState,
  } = useContext(ProjectContext);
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
    } else {
      toast.error("Please select at least one filter.");
    }
  };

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
    let currentData = currentState==="All Projects" ? projects : recentlyViewed
    if (currentData) {
      const filteredData = currentData?.filter(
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
  }, [projects, search, recentlyViewed]);

  const handleSelectedHeaderItem = (item) => {
    setCurrentState(item);
  };

  useEffect(() => {
    setCurrentState(
      pinnedObject?.PROJ === "RV" ? "Recently Viewed" : "All Projects"
    );
  }, []);

  return (
    <>
      <TableIntro
        heading={
          pinnedObject?.PROJ === "RV" ? "Recently Viewed" : "All Projects"
        }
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
        onApplyFilters={applyFiltersAndFetch}
        appliedFilters={appliedFilters}
        createPermission={useHasAccessToFeature("F013", "P000000007")}
        searchPermission={useHasAccessToFeature("F013", "P000000009")}
        onSelectedItem={handleSelectedHeaderItem}
      />
      <ProjectModal
        open={modalOpen}
        handleClose={handleModalClose}
        fetchProjectData={fetchProjects}
      />
      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHeader tableData={tableData} />
          <ProjectsTableBody
            data={
              currentState === "All Projects" ? currentData : recentlyViewed
            }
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

export default ProjectsTableStack;
