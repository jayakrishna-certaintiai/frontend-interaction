import { Paper, Table, TableContainer } from "@mui/material";
import React, { useState } from "react";
import CustomPagination from "../../components/Common/CustomPagination";
import TableHeader2 from "../../components/Common/TableHeader2";
import TableIntro from "../../components/Common/TableIntro";
import DocumentsTableBody from "../../components/Documents/DocumentsTableBody";

const tableData = {
  columns: [
    "",
    "Name",
    "Category",
    "Related To",
    "Uploaded On",
    "Uploaded By",
    "",
  ],
  rows: [
    {
      id: 1,
      name: "Attachment 01",
      category: "POC",
      relatedTo: "Project 1",
      uploadedOn: "12/12/2023",
      uploadedBy: "Prabhu Balakrishnan",
    },
    {
      id: 2,
      name: "Attachment 02",
      category: "POC",
      relatedTo: "Apple Inc.",
      uploadedOn: "19/12/2023",
      uploadedBy: "Prabhu Balakrishnan",
    },
    // ...add more rows as needed
  ],
};

function Documents() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);

  const totalPages = Math.ceil(tableData?.rows?.length / itemsPerPage);

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1);
  };

  let currentData = tableData?.rows?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Ensuring currentData always has 20 items
  const placeholderRow = {};
  while (currentData?.length < itemsPerPage) {
    currentData.push(placeholderRow);
  }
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
          heading={"All Documents"}
          btnName={"Upload"}
          page={"document"}
          //   data={data}
          totalItems={2 || 0}
          currentPage={1}
          itemsPerPage={20}
          //   onUploadClick={handleUploadClick}
          //   onSearch={handleSearch}
          latestUpdateTime={"3 minutes ago"}
          items={["All Documents", "Recently Viewed"]}
        />

        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHeader2 tableData={tableData} page={"document"}/>
            <DocumentsTableBody data={currentData}/>
          </Table>
        </TableContainer>
        <CustomPagination
          currentPage={1}
          totalPages={totalPages}
          changePage={handleChangePage}
          changeItemsPerPage={handleChangeItemsPerPage}
          minRows={20}
        />
      </Paper>
    </>
  );
}

export default Documents;
