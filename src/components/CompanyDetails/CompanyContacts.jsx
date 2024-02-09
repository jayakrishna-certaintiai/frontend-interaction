import React, {useState} from "react";
import { Box, Button, Table, TableContainer } from "@mui/material";
import UpdationDetails2 from "../Common/UpdationDetails2";
import AddIcon from "@mui/icons-material/Add";
import MiniTableHeader from "../Common/MiniTableHeader";
import CompanyDetailsTableBody from "./CompanyDetailsTableBody";
import ContactModal from "../Contacts/ContactModal";

const tableData = {
  columns: [
    "Name",
    "Title",
    "Phone",
    "Email Address",
    "",
  ],
  rows: [
    {
      id: 1,
      name: "Adam Smith",
      title: "Finance Head",
      phone: "(336) 222-7000",
      email: "adam.smith@apple.com",
    },
  ],
};

function CompanyContacts({data}) {
  const [modalOpen, setModalOpen] = useState(false);

  const handleModalClose = () => {
    setModalOpen(false);
  };

  return (
    <>
      <Box
        sx={{
          borderTop: "1px solid #E4E4E4",
          p: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <UpdationDetails2 items={data?.length} />
          <Button
            sx={{
              textTransform: "capitalize",
              borderRadius: "20px",
              backgroundColor: "#00A398",
              color: "white",
              mr: 2,
              "&:hover": {
                backgroundColor: "#00A398",
              },
            }} 
            onClick={() => setModalOpen(!modalOpen)}
          >
            <AddIcon style={{ fontSize: "17px", marginRight: "3px" }} />
            New Contact
          </Button>
        <ContactModal open={modalOpen} handleClose={handleModalClose} />
        </Box>
      </Box>
      <Box>
        <TableContainer
          sx={{
            width: "100%",
            overflowX: "auto",
            maxHeight:"50vh"
          }}
        >
          <Table aria-label="simple table" stickyHeader>
            <MiniTableHeader tableData={tableData} />
            <CompanyDetailsTableBody filledRows={data}/> 
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default CompanyContacts;
