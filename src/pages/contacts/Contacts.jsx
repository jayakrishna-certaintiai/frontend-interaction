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
    "Company",
    "Phone",
    "Email Address",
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
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);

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

  const { notifData, isNotificationVisible } = useContext(NotificationContext);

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
    const newContact = { ...contactInfo, id: Date.now() }; 
    const updatedData = [...data, newContact];
  
    setData(updatedData); 
  
    const apiUrl = `${BaseURL}/api/v1/contacts/001/1/create-contact`;
    try {
      const response = await axios.post(apiUrl, contactInfo);
      console.log(response.data);
  
    } catch (error) {
      console.error(error);
      setData(data);
    }
  };
  

  const handleSearch = (input) => {
    setSearch(input);
    // console.log(search)
  };

  useEffect(() => {
    if (data) {
      const filteredData = data.filter(
        (task) =>
          task.firstName
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          task.lastName.toLowerCase().includes(search.toLowerCase()) ||
          // task.employeeTitle.toLowerCase().includes(search.toLowerCase()) ||
          task.email.toLowerCase().includes(search.toLowerCase()) ||
          task.companyId.toString().includes(search)
      );
      setFilteredRows(filteredData);
      setCurrentPage(1);
    }  
  }, [data, search]);

// console.log("data:", data);
  return (
    <>
      <Header />
      <Navbar />
      {isNotificationVisible && <FloatingNotifications tasks={notifData?.tasks}/>}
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
          totalItems={filteredRows?.length || 0}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onUploadClick={handleUploadClick}
          onSearch={handleSearch}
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
