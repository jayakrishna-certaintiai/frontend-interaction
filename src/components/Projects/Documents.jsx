import React from "react";
import { Box, Button,Table, TableContainer } from "@mui/material";
import UpdationDetails2 from "../Common/UpdationDetails2";
import MiniTableHeader from "../Common/MiniTableHeader";
import { GoUpload } from "react-icons/go";
import DocumentTableBody from "./DocumentTableBody";

const tableData = {
  columns: [
    "Name",
    "Category",
    "Uploaded On",
    "Uploaded By",
    "",
  ],
  rows: [
    {
      name: "Attachment 01",
      category: "POC",
      uploadedOn: "18/11/2023",
      uploadedBy: "Prabhu Balakrishnan",
    },
  ],
};



function Documents() {
  const filledRows = [
    ...tableData.rows,
    ...Array(10 - tableData.rows.length).fill({}),
  ];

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
          <UpdationDetails2 />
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
          >
            <GoUpload style={{ fontSize: "17px", marginRight: "3px" }} />
            Upload
          </Button>
        </Box>
      </Box>
      <Box>
        <TableContainer
          sx={{ width: "100%", maxWidth: "620px", overflowX: "auto" }}
        >
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <MiniTableHeader tableData={tableData} />
            <DocumentTableBody filledRows={filledRows} />
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default Documents;
