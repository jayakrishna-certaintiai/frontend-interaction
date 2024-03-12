import React, { useState, useEffect, useContext } from "react";
import { Table, TableContainer } from "@mui/material";
import TableIntro from "../Common/TableIntro";
import TableHeader from "../Common/TableHeader";
import CompanyTableBody from "./CompanyTableBody";
import CustomPagination from "../Common/CustomPagination";
import CompanyModal from "./CompanyModal";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { ClientContext } from "../../context/ClientContext";
import { pinnedObject } from "../../constants/PinnedString";

const tableData = {
  columns: [
    "Client Name",
    "Client ID",
    "Projects",
    "Portfolios",
    "Billing Country",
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

function CompanyTableStack({
  data,
  latestUpdateTime,
  getData,
  onApplyFilters,
  appliedFilters,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const { setCurrentState, currentState } = useContext(ClientContext);

  const totalPages = Math.ceil(data?.length / itemsPerPage);

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
    // setCurrentPage(1);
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
    // console.log(search)
  };

  useEffect(() => {
    if (data) {
      const filteredData = data?.filter(
        (task) =>
          task?.companyName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyId?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyType?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.primaryContact
            ?.toLowerCase()
            ?.includes(search?.toLowerCase()) ||
          task?.phone?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.billingCity?.toLowerCase()?.includes(search?.toLowerCase())
        // task?.reconcileRevision?.toString()?.includes(search)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
      setCurrentPage(1);
    }
  }, [data, search]);

  const handleSelectedHeaderItem = (item) => {
    setCurrentState(item);
  };

  useEffect(() => {
    console.log("currentState:", currentState);
  }, [currentState]);

  return (
    <>
      <TableIntro
        heading={
          pinnedObject?.CLNT === "ALL" ? "All Clients" : "Recently Viewed"
        }
        btnName={"New Client"}
        page={"company"}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        totalItems={filteredRows?.length || 0}
        onUploadClick={handleUploadClick}
        onSearch={handleSearch}
        latestUpdateTime={latestUpdateTime}
        items={["All Clients", "Recently Viewed"]}
        onApplyFilters={onApplyFilters}
        appliedFilters={appliedFilters}
        createPermission={useHasAccessToFeature("F005", "P000000007")}
        searchPermission={useHasAccessToFeature("F005", "P000000009")}
        onSelectedItem={handleSelectedHeaderItem}
      />
      <CompanyModal
        open={modalOpen}
        handleClose={handleModalClose}
        getData={getData}
      />
      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHeader tableData={tableData} />
          <CompanyTableBody
            filledRows={currentData}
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

export default CompanyTableStack;
