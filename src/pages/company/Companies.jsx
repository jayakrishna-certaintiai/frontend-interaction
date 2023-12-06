import React, { useState } from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { Box, Paper, Typography } from "@mui/material";
import BarChart from "../../components/Common/BarChart";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Button,
  InputBase,
  InputAdornment,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { GiPin } from "react-icons/gi";
import AddIcon from "@mui/icons-material/Add";
import { HiFilter } from "react-icons/hi";
import SearchIcon from "@mui/icons-material/Search";
import { GoDownload } from "react-icons/go";

const chartPaperStyle = {
  flex: 1,
  borderRadius: "20px",
  height: "250px",
};

const layoutBoxStyle = {
  width: "95%",
  mx: "auto",
  display: "flex",
  mt: 3,
  gap: "20px",
};

const tableData = {
  columns: ['Company Name', 'Projects', 'Company Site', 'Billing State/Province', 'Type', 'SPOC', 'Phone', 'Mail'],
  rows: [
    {
      id: 1,
      companyName: 'Apple Inc.',
      projects: 12,
      companySite: 'California',
      billingState: 'California',
      type: 'Parent',
      spoc: 'Adam Smith',
      phone: '(336) 222-7000',
      mail: 'adam.smith@apple.com'
    },
    {
      id: 2,
      companyName: 'Burlington Textiles Corp of America',
      projects: 8,
      companySite: 'Texas',
      billingState: 'Texas',
      type: 'Direct',
      spoc: 'Trisha Col',
      phone: '(632) 782-2619',
      mail: 'col.trisha@btca.com'
    },
    // ...add more rows as needed
  ]
};

function Companies() {
  // const [companies, setCompanies] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const style = {
    borderRadius: "50%",
    border: "1px solid #00A398",
    padding: "5px",
    fontSize: "28px",
    color: "#00A398",
  };
  const inputStyle = {
    borderRadius: "20px",
    width: "50%",
    height: "40px",
    border: "1px solid #9F9F9F",
    mr: 2,
  };
  const searchIconStyle = {
    color: "#9F9F9F",
    ml: "3px",
    mr: "-3px",
    width: "20px",
    height: "20px",
  };

  return (
    <div>
      <Header />
      <Navbar />
      <FloatingNotifications />
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"R&D Expense Cumulated (in $)"} />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"Upcoming Claims"} />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"Uncertain R&D Hours"} />
        </Paper>
      </Box>
      <Paper
        sx={{ width: "95%", mx: "auto", mt: 3, borderRadius: "25px", mb: 3 }}
      >
        <Box sx={{ display: "flex" }}>
          <Box sx={{ flex: 1, display: "flex" }}>
            <Typography
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: "33px",
                color: "#404040",
                ml: 2,
                fontWeight: 600,
                mt: 1,
              }}
            >
              All Companies{" "}
              <KeyboardArrowDownIcon
                sx={{ fontSize: "17px", ml: 0.5, mr: 1 }}
              />
              <GiPin style={style} />
            </Typography>
          </Box>
          <Box sx={{ flex: 1 }}></Box>
          <Box sx={{ flex: 2, display: "flex", alignItems: "center" }}>
            <Button
              variant="contained"
              sx={{
                textTransform: "capitalize",
                borderRadius: "20px",
                backgroundColor: "#00A398",
                mr: 2,
              }}
            >
              <AddIcon /> New Company
            </Button>
            <InputBase
              type="text"
              placeholder="Search..."
              startAdornment={
                <InputAdornment position="start">
                  <SearchIcon sx={searchIconStyle} />
                </InputAdornment>
              }
              sx={inputStyle}
            />
            <HiFilter
              style={{
                color: "white",
                borderRadius: "50%",
                backgroundColor: "#00A398",
                fontSize: "28px",
                padding: "5px",
                marginRight: "16px",
              }}
            />
            <GoDownload
              style={{
                color: "white",
                borderRadius: "50%",
                backgroundColor: "#00A398",
                fontSize: "28px",
                padding: "5px",
              }}
            />
          </Box>
        </Box>
        <Typography sx={{fontSize:"17px", color:"#9F9F9F", ml:2}}>
        1 - 10 of 67 items &bull; Updated 3 minutes ago
        </Typography>
        <TableContainer >
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            {tableData.columns.map((column, index) => (
              <TableCell key={index}>{column}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {tableData.rows.map((row) => (
            <TableRow
              key={row.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">{row.companyName}</TableCell>
              <TableCell>{row.projects}</TableCell>
              <TableCell>{row.companySite}</TableCell>
              <TableCell>{row.billingState}</TableCell>
              <TableCell>{row.type}</TableCell>
              <TableCell>{row.spoc}</TableCell>
              <TableCell>{row.phone}</TableCell>
              <TableCell>{row.mail}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
        <TablePagination
          component="div"
          count={5}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </div>
  );
}

export default Companies;
