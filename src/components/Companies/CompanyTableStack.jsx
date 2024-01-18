import React, { useState } from "react";
import { Table, TableContainer } from "@mui/material";
import TableIntro from "../Common/TableIntro";
import TableHeader from "../Common/TableHeader";
import CompanyTableBody from "./CompanyTableBody";
import CustomPagination from "../Common/CustomPagination";
import CompanyModal from "./CompanyModal";

const tableData = {
  columns: [
    "Company Name",
    "Company ID",
    "Projects",
    "Portfolios",
    "Location",
    "Type",
    "Primary Contact",
    "Phone",
    "Email Address",
  ],
  rows: [
    {
      id: 1,
      companyName: "Apple Inc.",
      projects: 12,
      companySite: "California",
      billingState: "California",
      type: "Parent",
      spoc: "Adam Smith",
      phone: "(336) 222-7000",
      mail: "adam.smith@apple.com",
    },
    {
      id: 2,
      companyName: "Burlington Textiles Corp of America",
      projects: 8,
      companySite: "Texas",
      billingState: "Texas",
      type: "Direct",
      spoc: "Trisha Col",
      phone: "(632) 782-2619",
      mail: "col.trisha@btca.com",
    },
    // ...add more rows as needed
  ],
};

function CompanyTableStack({data}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);

  const totalPages = Math.ceil(data?.length / itemsPerPage);

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
    // setCurrentPage(1); 
  };

  const currentData = data?.slice(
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

  return (
    <>
      <TableIntro
        heading={"All Companies"}
        btnName={"New Company"}
        page={"company"}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        totalItems={data?.length || 0}
        onUploadClick={handleUploadClick}
      />
      <CompanyModal open={modalOpen} handleClose={handleModalClose} />
      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHeader tableData={tableData} />
          <CompanyTableBody filledRows={currentData} currentPage={currentPage} itemsPerPage={itemsPerPage}/>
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

export default CompanyTableStack;
