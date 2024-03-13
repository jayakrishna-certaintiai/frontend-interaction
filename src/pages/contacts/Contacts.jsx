import { Paper, Table, TableContainer } from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import CustomPagination from "../../components/Common/CustomPagination";
import TableHeader from "../../components/Common/TableHeader";
import TableIntro from "../../components/Common/TableIntro";
import ContactModal from "../../components/Contacts/ContactModal";
import ContactsTableBody from "../../components/Contacts/ContactsTableBody";
import { BaseURL } from "../../constants/Baseurl";
import { updateTimeDifference } from "../../utils/helper/UpdateTimeDifference";
import { ContactContext } from "../../context/ContactContext";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import { FilterListContext } from "../../context/FiltersListContext";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { pinnedObject } from "../../constants/PinnedString";

const tableData = {
  columns: ["Name", "Title", "Client", "Phone", "Email Address", ""],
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
  const { clientList } = useContext(FilterListContext);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  // const [dummy, setDummy] = useState(null);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  const {
    contactData,
    fetchContactData,
    contactFilterState,
    setIsContactFilterApplied,
    setCurrentState,
    currentState,
  } = useContext(ContactContext);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  const totalPages = Math.ceil(contactData?.length / itemsPerPage);

  const appliedFilters = {
    Clients: contactFilterState.company,
    Title: contactFilterState.titleName,
  };

  useEffect(() => {
    const shouldFetchWithFiltersContact =
      contactFilterState.companyId.length > 0 ||
      contactFilterState.titleName !== "";
    if (shouldFetchWithFiltersContact) {
      let contactOptions = {
        ...(contactFilterState.companyId.length > 0 && {
          companyIds: contactFilterState.companyId,
        }),
        ...(contactFilterState.titleName !== "" && {
          employeeTitles: [contactFilterState.titleName],
        }),
      };
      fetchContactData(contactOptions);
    } else {
      fetchContactData();
    }
    setCurrentState(
      pinnedObject?.CONT === "RV" ? "Recently Viewed" : "All Contacts"
    );
  }, []);

  const applyFiltersAndFetch = (filters) => {
    if (areFiltersApplied(appliedFilters)) {
      fetchContactData(filters);
      setIsContactFilterApplied(true);
    } else {
      toast.error("Please select at least one filter.");
    }
  };

  const fetchRecentlyViewedContactsList = async () => {
    try {
      const response = await axios.get(
        `${BaseURL}/api/v1/recently-viewed/${localStorage.getItem(
          "userid"
        )}/get-recently-viewed?recentlyViewedFilters=contact`
      );
      setRecentlyViewed(response.data.data);
      console.log("recentlyViewed:", response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRecentlyViewedContactsList();
  }, [currentState]);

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

  const handleUploadClick = () => {
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const addContact = async (contactInfo) => {
    const apiUrl = `${BaseURL}/api/v1/contacts/${localStorage.getItem(
      "userid"
    )}/1/create-contact`;

    try {
      const response = await axios.post(apiUrl, contactInfo);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const handleAddContact = async (contactInfo) => {
    toast
      .promise(addContact(contactInfo), {
        loading: "Adding New Contact...",
        success: (data) => data?.message || "Contact added successfully",
        error: (error) =>
          error.response?.data?.error?.message || "Failed to add contact.",
      })
      .then(() => {
        fetchContactData();
      })
      .catch((error) => {
        console.error("Contact addition failed:", error);
      });
  };

  const handleSearch = (input) => {
    setSearch(input);
    // console.log(search)
  };

  useEffect(() => {
    let currentData =
      currentState === "All Contacts" ? contactData : recentlyViewed;
    if (currentData) {
      const filteredData = currentData?.filter(
        (task) =>
          task?.firstName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.lastName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          // task.employeeTitle.toLowerCase().includes(search.toLowerCase()) ||
          task?.email?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyId?.toString()?.includes(search)
      );
      setFilteredRows(filteredData);
      setCurrentPage(1);
    }
  }, [contactData, search, recentlyViewed]);

  useEffect(() => {
    const timeDifference = updateTimeDifference(contactData, "modifiedTime");
    setLatestUpdateTime(timeDifference);
  }, [contactData]);

  useEffect(() => {
    const shouldFetchWithFiltersContact =
      contactFilterState.companyId.length > 0 ||
      contactFilterState.titleName !== "";
    if (shouldFetchWithFiltersContact) {
      let contactOptions = {
        ...(contactFilterState.companyId.length > 0 && {
          companyIds: contactFilterState.companyId,
        }),
        ...(contactFilterState.titleName !== "" && {
          employeeTitles: [contactFilterState.titleName],
        }),
      };
      fetchContactData(contactOptions);
    } else {
      fetchContactData();
    }
  }, []);

  const isCreate = useHasAccessToFeature("F033", "P000000007");
  const isSearch = useHasAccessToFeature("F033", "P000000009");
  const handleSelectedHeaderItem = (item) => {
    setCurrentState(item);
  };

  return (
    <>
      {useHasAccessToFeature("F033", "P000000008") && (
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
            heading={pinnedObject?.CONT === "RV" ? "Recently Viewed" : "All Contacts"}
            btnName={"New Contact"}
            page={"contact"}
            data={contactData}
            totalItems={filteredRows?.length || 0}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
            onUploadClick={handleUploadClick}
            onSearch={handleSearch}
            latestUpdateTime={latestUpdateTime}
            items={["All Contacts", "Recently Viewed"]}
            onApplyFilters={applyFiltersAndFetch}
            appliedFilters={appliedFilters}
            createPermission={isCreate}
            searchPermission={isSearch}
            onSelectedItem={handleSelectedHeaderItem}
          />
          <ContactModal
            open={modalOpen}
            handleClose={handleModalClose}
            onAddContact={handleAddContact}
            clients={clientList}
          />
          <TableContainer>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHeader tableData={tableData} />
              <ContactsTableBody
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
            minRows={20}
          />
          <Toaster />
        </Paper>
      )}
    </>
  );
}

export default Contacts;
