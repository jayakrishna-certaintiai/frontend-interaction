import { Paper, Table, TableContainer } from "@mui/material";
import React, {useState} from "react";
import CustomPagination from "../../components/Common/CustomPagination";
import TableHeader2 from "../../components/Common/TableHeader2";
import TableIntro from "../../components/Common/TableIntro";
import PortfoliosTableBody from "../../components/Portfolios/PortfoliosTableBody";

const tableData = {
  columns: [
    "Name",
    "Projects",
    "Client",
    "Created On",
    "Created By",
    "R&D Expense",
    "",
  ],
  rows: [
    {
      id: 1,
      name: "Rogers",
      project: "12",
      company: "Apple Inc.",
      createdOn: "12/12/2023",
      createdBy: "Prabhu Balakrishnan",
      rndExpense: "$ 12,213.59",
    },
    // ...add more rows as needed
  ],
};

function Portfolios() {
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
          heading={"All Portfolios"}
          btnName={"New Portfolio"}
          page={"portfolio"}
          //   data={data}
          totalItems={1 || 0}
          currentPage={1}
          itemsPerPage={20}
          //   onUploadClick={handleUploadClick}
          //   onSearch={handleSearch}
          latestUpdateTime={"3 minutes ago"}
          items={["All Portfolios", "Recently Viewed"]}
        />

        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHeader2 tableData={tableData} />
            <PortfoliosTableBody data={currentData} />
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

export default Portfolios;
