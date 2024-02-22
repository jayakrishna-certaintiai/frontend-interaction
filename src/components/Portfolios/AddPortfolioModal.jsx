import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  Button,
  InputAdornment,
  InputBase,
  InputLabel,
  MenuItem,
  Modal,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

const styles = {
  flexBoxItem: {
    display: "flex",
    justifyContent: "space-between",
    px: 2,
  },
  label: {
    color: "#404040",
    fontSize: "14px",
    fontWeight: 600,
  },
  inputBase: {
    borderRadius: "20px",
    height: "40px",
    border: "1px solid #E4E4E4",
    pl: 1,
    width: "200px",
  },
  iconStyle: { fontSize: "17px", color: "#00A398" },
  paperStyle: {
    boxShadow: "0px 3px 6px #0000001F",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    boxShadow: 3,
    borderRadius: "20px",
    margin: "auto",
    maxWidth: "90%",
    width: 650,
  },
  titleStyle: {
    borderBottom: "1px solid #E4E4E4",
    px: 2.5,
    textAlign: "left",
    fontWeight: 600,
    fontSize: "13px",
    py: 1,
  },
  uploadBoxStyle: {
    border: "1px dashed #E4E4E4",
    borderWidth: "2px",
    ml: 2,
    mr: 2,
    borderRadius: "20px",
    height: "300px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
  },
  buttonStyle: {
    mr: 1,
    borderRadius: "20px",
    textTransform: "capitalize",
    backgroundColor: "#9F9F9F",
    "&:hover": { backgroundColor: "#9F9F9F" },
  },
  uploadButtonStyle: {
    borderRadius: "20px",
    textTransform: "capitalize",
    backgroundColor: "#00A398",
    "&:hover": { backgroundColor: "#00A398" },
  },
  modalStyle: {
    display: "flex",
  },
  innerBox: {
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    cursor: "pointer",
  },
  buttonBox: {
    mt: 1,
    display: "flex",
    justifyContent: "flex-end",
    px: 2,
    mb: 2,
  },
  searchIconStyle: {
    color: "#9F9F9F",
    ml: "3px",
    mr: "-3px",
    width: "20px",
    height: "20px",
  },
  cellStyle: {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "center",
    fontSize: "13px",
    py: 1,
  },
  headerRowStyle: {
    backgroundColor: "rgba(64, 64, 64, 0.1)",
  },
};
const tableData = {
  columns: ["Project Name", "Project ID"],
};
const AddPortfolioModal = ({
  open,
  handleClose,
  handleSubmit,
  type,
  data,
  clients,
}) => {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [monthYear, setMonthYear] = useState("");
  const [company, setCompany] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  //   const [project, setProject] = useState("");

  const onFormSubmit = (e) => {
    e.preventDefault();
    if (type === "upload" && file && year && month && company) {
      handleSubmit({ file, company, month, year });
    } else if (type === "reupload" && file) {
      handleSubmit({
        file,
        company: data?.companyId,
        month: data?.month,
        year: data?.year,
      });
    } else {
      console.log("error");
    }
  };

  return (
    <Modal open={open} onClose={handleClose} sx={styles.modalStyle}>
      <Paper sx={styles.paperStyle}>
        <Typography variant="h6" sx={styles.titleStyle}>
          Add New Portfolio
        </Typography>
        <Box sx={styles.flexBoxItem}>
          <Box>
            <InputLabel sx={styles.label}>Portfolio Name</InputLabel>
            <InputBase
              type="text"
              sx={{
                ...styles.inputBase,
                width: "300px",
              }}
              name="monthYear"
              value={monthYear}
              onChange={(e) => setMonthYear(e.target.value)}
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>Client</InputLabel>
            <Select
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              sx={{
                ...styles.inputBase,
                width: "300px",
                border: "none",
              }}
            >
              {clients?.map((client) => (
                <MenuItem value={client?.companyId} key={client?.companyId}>
                  {client?.companyName}
                </MenuItem>
              ))}
            </Select>
          </Box>
        </Box>
        <Box sx={{ px: 2 }}>
          <InputLabel sx={styles.label}>Projects</InputLabel>
          <InputBase
            type="text"
            placeholder="Search..."
            // onChange={handleSearchInputChange}
            startAdornment={
              <InputAdornment position="start">
                <SearchIcon sx={styles.searchIconStyle} />
              </InputAdornment>
            }
            sx={{
              ...styles.inputBase,
              width: "100%",
            }}
          />
        </Box>
        <Box sx={{ px: 2 }}>
          <TableContainer>
            <Table sx={{ minWidth: 400 }} aria-label="simple table">
              <TableHead>
                <TableRow sx={styles?.headerRowStyle}>
                  <TableCell
                    sx={{
                      ...styles?.cellStyle,
                      textAlign: "left",
                    }}
                  >
                    Project Name
                  </TableCell>
                  <TableCell
                    sx={{
                      ...styles?.cellStyle,
                      textAlign: "left",
                    }}
                  >
                    Project ID
                  </TableCell>
                  <TableCell sx={styles?.cellStyle}></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[].map((row, rowIndex) => (
                  <TableRow key={rowIndex}>
                    <TableCell sx={{ ...styles?.cellStyle, textAlign: "left" }}>
                      {row?.projectName || ""}
                    </TableCell>
                    <TableCell sx={styles?.cellStyle}>
                      {row?.projectIdentifier || ""}
                    </TableCell>
                    <TableCell
                      sx={{
                        ...styles?.cellStyle,
                        textAlign: "center",
                      }}
                    ></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
        <Box sx={styles.buttonBox}>
          <Button
            variant="contained"
            sx={styles.buttonStyle}
            onClick={handleClose}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            sx={styles.uploadButtonStyle}
            onClick={onFormSubmit}
          >
            Add Portfolio
          </Button>
        </Box>
      </Paper>
    </Modal>
  );
};

export default AddPortfolioModal;
