import React, { useState, useEffect, useContext } from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import TableIntro from "../../components/Common/TableIntro";
import { Table, TableContainer, Paper } from "@mui/material";
import TableHeader from "../../components/Common/TableHeader";
import ContactsTableBody from "../../components/Contacts/ContactsTableBody";
import axios from "axios";
import CustomPagination from "../../components/Common/CustomPagination";
import ContactModal from "../../components/Contacts/ContactModal";
import { NotificationContext } from "../../context/NotificationContext";
import { BaseURL } from "../../constants/Baseurl";

const tableData = {
  columns: [
    "Name",
    "Title",
    "Role",
    "Company",
    "Phone",
    "Email Address",
    "R&D Expense",
    "",
  ],
  rows: [
    {
      id: 1,
      name: "Adam Smith",
      title: "Finance Head",
      role: "Finance Head",
      company: "Apple Inc.",
      phone: "(336) 222-7000",
      emailAddress: "adam.smith@apple.com",
      rndExpense: "$ 12,213.59",
    },
    // ...add more rows as needed
  ],
};

function Contacts() {
  const [data, setData] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20); 
  const [modalOpen, setModalOpen] = useState(false);

  const totalPages = Math.ceil(data?.length / itemsPerPage);

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1); 
  };

  let currentData = data?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Ensuring currentData always has 20 items
  const placeholderRow = {}; 
  while (currentData?.length < itemsPerPage) {
    currentData.push(placeholderRow); 
  }

  const { notifData } = useContext(NotificationContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/contacts/001/1/get-contacts`
        );
        // console.log(response.data.data);
        setData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const handleUploadClick = () => {
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const addContact = async (contactInfo) => {
    const apiUrl = `${BaseURL}/api/v1/contacts/001/1/create-contact`;
    // console.log("contactInfo:", contactInfo);
    try {
      const response = await axios.post(apiUrl, contactInfo);
      console.log(response.data);
      // Handle the response or refresh the contact list
    } catch (error) {
      console.error(error);
      // Handle the error
    }
  };

  return (
    <>
      <Header />
      <Navbar />
      <FloatingNotifications tasks={notifData?.tasks}/>
      <Paper
        sx={{
          display: "flex",
          width: "95%",
          mx: "auto",
          mt: 3,
          flexDirection: "column",
          borderRadius: "20px",
          mb: 3,
        }}
      >
        <TableIntro
          heading={"All Contacts"}
          btnName={"New Contact"}
          page={"contact"}
          data={data}
          totalItems={data?.length || 0}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onUploadClick={handleUploadClick}
        />
        <ContactModal open={modalOpen} handleClose={handleModalClose} onAddContact={addContact} />
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHeader tableData={tableData} />
            <ContactsTableBody data={currentData} currentPage={currentPage} itemsPerPage={itemsPerPage}/>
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

export default Contacts;
