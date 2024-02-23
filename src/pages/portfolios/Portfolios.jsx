import { Paper, Table, TableContainer } from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import CustomPagination from "../../components/Common/CustomPagination";
import TableHeader2 from "../../components/Common/TableHeader2";
import TableIntro from "../../components/Common/TableIntro";
import AddPortfolioModal from "../../components/Portfolios/AddPortfolioModal";
import PortfoliosTableBody from "../../components/Portfolios/PortfoliosTableBody";
import { BaseURL } from "../../constants/Baseurl";
import { AuthContext } from "../../context/AuthProvider";
import { ClientContext } from "../../context/ClientContext";
import { getTimeDifference } from "../../utils/helper/UpdateTimeDifference";
import { formattedDate } from "../../utils/helper/FormatDatetime";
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
  const [modalOpen, setModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  const { clientIds } = useContext(AuthContext);
  const { clientData } = useContext(ClientContext);
  const totalPages = Math.ceil(data?.length / itemsPerPage);

  const handleUploadClick = () => {
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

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
          task?.projects?.toString()?.includes(search) ||
          formattedDate(task?.createdTime)
            ?.toLowerCase()
            ?.includes(search?.toLowerCase())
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

  const handleFormSubmit = async (formData) => {
    const apiUrl = `${BaseURL}/api/v1/portfolios/abhinash/CM0001/create-portfolio`;
    const data = {
      portfolioId: "90095",
      projects: "['PROJ-00091','PROJ-00519','PROJ-00141']",
      portfolioName: "Alpha-three",
    };

    toast.promise(
      (async () => {
        const response = await axios.post(apiUrl, data, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        fetchData();
        handleModalClose();
        return response;
      })(),
      {
        loading: "Adding New Portfolio...",
        success: (response) =>
          response.data.message || "Portfolio added successfully",
        error: (response) =>
          response.data.error.message || "Failed to adding new portfolio.",
      }
    );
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
          heading={"All Portfolios"}
          btnName={"New Portfolio"}
          page={"portfolio"}
          data={data}
          totalItems={filteredRows?.length || 0}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onUploadClick={handleUploadClick}
          onSearch={handleSearch}
          latestUpdateTime={latestUpdateTime?.difference}
          items={["All Portfolios", "Recently Viewed"]}
        />
        <AddPortfolioModal
          open={modalOpen}
          handleClose={handleModalClose}
          handleSubmit={handleFormSubmit}
          type={"upload"}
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
