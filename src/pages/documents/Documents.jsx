import { Paper, Table, TableContainer } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import CustomPagination from "../../components/Common/CustomPagination";
import TableHeader2 from "../../components/Common/TableHeader2";
import TableIntro from "../../components/Common/TableIntro";
import DocumentsTableBody from "../../components/Documents/DocumentsTableBody";
import { ClientContext } from "../../context/ClientContext";
import DocumentsModal from "../../components/Documents/DocumentsModal";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import { getTimeDifference } from "../../utils/helper/UpdateTimeDifference";
import toast, { Toaster } from "react-hot-toast";
import { formattedDate } from "../../utils/helper/FormatDatetime";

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

const documentType = ["SOW", "Project Plan", "User Stories"];

function Documents() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [modalOpen, setModalOpen] = useState(false);
  const { clientData } = useContext(ClientContext);
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");

  const totalPages = Math.ceil(filteredRows?.length / itemsPerPage);
  const userId = localStorage.getItem("userid");

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleUploadClick = () => {
    setModalOpen(true);
  };

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${BaseURL}/api/v1/documents/${userId}/get-docs`
      );
      // console.log(response.data.data);
      setData(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleModalClose = () => {
    setModalOpen(false);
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

  const handleSearch = (input) => {
    setSearch(input);
  };

  useEffect(() => {
    if (data) {
      const filteredData = data?.filter(
        (task) =>
          task?.relatedTo?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.documentName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.documentType?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.createdBy?.toLowerCase()?.includes(search?.toLowerCase())||
          formattedDate(task?.createdTime)?.toLowerCase()?.includes(search?.toLowerCase())
      );
      setFilteredRows(filteredData);
      setCurrentPage(1);
    }
  }, [data, search]);

  useEffect(() => {
    const timeDifference = getTimeDifference(data, "createdTime");
    setLatestUpdateTime(timeDifference);
  }, [data]);

  const handleFormSubmit = async (formData) => {
    console.log("formdata", formData);
    const apiUrl = `${BaseURL}/api/v1/documents/${localStorage.getItem(
      "userid"
    )}/upload-doc`;

    const formDataToSubmit = new FormData();
    formData.files.forEach((file) => {
      formDataToSubmit.append("documents", file);
    });

    // Append other data
    formDataToSubmit.append("companyId", formData.companyId);
    formDataToSubmit.append("relatedTo", formData.relatedTo);
    formDataToSubmit.append("relationId", formData.relationId);
    formDataToSubmit.append("docType", formData.doc);

    console.log("data:", formDataToSubmit);
    toast.promise(
      axios
        .post(apiUrl, formDataToSubmit, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((response) => {
          fetchData();
          handleModalClose();
          return response; // Properly return response for toast.promise
        })
        .catch((error) => {
          throw error; // Properly throw error for toast.promise
        }),
      {
        loading: "Uploading Documents...",
        success:
          "The file has been uploaded successfully and is currently in the processing queue. You'll receive a notification once processing is complete.",
        error: "Failed to upload document.",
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
          heading={"All Documents"}
          btnName={"Upload"}
          page={"document"}
          //   data={data}
          totalItems={data?.length || 0}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onUploadClick={handleUploadClick}
          onSearch={handleSearch}
          latestUpdateTime={latestUpdateTime?.difference}
          items={["All Documents", "Recently Viewed"]}
        />
        <DocumentsModal
          open={modalOpen}
          handleClose={handleModalClose}
          handleSubmit={handleFormSubmit}
          type={"upload"}
          clients={clientData}
          docType={documentType}
        />
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHeader2 tableData={tableData} page={"document"} />
            <DocumentsTableBody data={currentData} />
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
      <Toaster />
    </>
  );
}

export default Documents;
