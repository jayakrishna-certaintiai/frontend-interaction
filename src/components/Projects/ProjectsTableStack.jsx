import React, { useState, useEffect } from "react";
import { Table, TableContainer } from "@mui/material";
import TableIntro from "../Common/TableIntro";
import TableHeader from "../Common/TableHeader";
import ProjectsTableBody from "./ProjectsTableBody";
import CustomPagination from "../Common/CustomPagination";
import ProjectModal from "./ProjectModal";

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

function ProjectsTableStack({ data, getData, latestUpdateTime }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);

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
    if (data) {
      const filteredData = data?.filter(
        (task) =>
          task?.projectName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.projectId?.toLowerCase()?.includes(search?.toLowerCase()) ||
          // task.projectManager.toLowerCase().includes(search.toLowerCase()) ||
          task?.description?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyId?.toString()?.includes(search) ||
          task?.accountingYear?.toString()?.includes(search)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
      setCurrentPage(1);
    }
  }, [data, search]);
  return (
    <>
      <TableIntro
        heading={"All Projects"}
        btnName={"New Project"}
        page={"project"}
        data={data}
        totalItems={filteredRows?.length || 0}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        onUploadClick={handleUploadClick}
        onSearch={handleSearch}
        items={["All Projects", "Recently Viewed"]}
        latestUpdateTime={latestUpdateTime}
      />
      <ProjectModal open={modalOpen} getData={getData} handleClose={handleModalClose} />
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
