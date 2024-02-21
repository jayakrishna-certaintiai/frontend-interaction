import { Paper, Table, TableContainer } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import CustomPagination from "../../components/Common/CustomPagination";
import TableHeader2 from "../../components/Common/TableHeader2";
import TableIntro from "../../components/Common/TableIntro";
import PortfoliosTableBody from "../../components/Portfolios/PortfoliosTableBody";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import { getTimeDifference } from "../../utils/helper/UpdateTimeDifference";
import { AuthContext } from "../../context/AuthProvider";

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
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  const {clientIds} = useContext(AuthContext);
  const totalPages = Math.ceil(data?.length / itemsPerPage);

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1);
  };

  let currentData = filteredRows?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Ensuring currentData always has 20 items
  const placeholderRow = {};
  while (currentData?.length < itemsPerPage) {
    currentData.push(placeholderRow);
  }

  const fetchData = async () => {
    try {
      const promises = clientIds?.map((clientId) =>
        axios.get(
          `${BaseURL}/api/v1/portfolios/${localStorage.getItem(
            "userid"
          )}/${clientId}/get-portfolios`
        )
      );

      const responses = await Promise.all(promises);

      const combinedData = responses?.flatMap((response) => response.data.data);

      setData(combinedData);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSearch = (input) => {
    setSearch(input);
  };

  useEffect(() => {
    if (data) {
      const filteredData = data?.filter(
        (task) =>
          task?.name?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.createdBy?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.client?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.projects?.toString()?.includes(search)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
      setCurrentPage(1);
    }
  }, [data, search]);

  useEffect(() => {
    const timeDifference = getTimeDifference(data, "createdOn");
    setLatestUpdateTime(timeDifference);
  }, [data]);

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
          data={data}
          totalItems={filteredRows?.length || 0}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          //   onUploadClick={handleUploadClick}
          onSearch={handleSearch}
          latestUpdateTime={latestUpdateTime?.difference}
          items={["All Portfolios", "Recently Viewed"]}
        />

        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHeader2 tableData={tableData} />
            <PortfoliosTableBody data={currentData} />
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

export default Portfolios;
