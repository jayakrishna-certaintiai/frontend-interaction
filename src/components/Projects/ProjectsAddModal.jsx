import React, { useState } from 'react';

import {
    Modal,
    Button,
    Select,
    MenuItem,
    InputLabel,
    Box,
    Typography,
    Paper,
  } from "@mui/material";
  import { GoUpload } from "react-icons/go";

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
      width: 700,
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
  };

const ProjectsAddModal = ( { open, handleClose, handleSubmit, type, data, clients } ) => {
    const [file, setFile] = useState(null);
    const [monthYear, setMonthYear] = useState(null);
    const [client, setClient] = useState(null);

    const handleFileChange = (e) => {
        const selectFile = e.target.files[0];
        if (selectFile) {
            setFile(selectFile);
        }
    }

    const handleClearFile = () => {
        setFile(null);
    }

    const handleFileDrop = (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        files && files[0] && setFile(files[0]);
    }

    const handleMonthYearChange = (e) => {
        const selectedValue = e.target.value;
        const [selectedMonth, selectedYear] = selectedValue.split(" ");

        const fullMonthName = months.find((month) => month.startsWith(selectedMonth));

        const newMonthYear = {
            month : fullMonthName,
            year : selectedYear
        }

        setMonthYear(newMonthYear && newMonthYear);
    }

    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const monthYearOptions = [];

    for (let year = 2020; year <= 2030; year++) {
        months.forEach((month) => {
            monthYearOptions.push(`${month.substring(0, 3)} ${year}`);
        })
    }

  return (
    <Modal open={open} onClose={handleClose} sx={styles.modalStyle}>
        <Paper sx={styles.paperStyle}>
            <Typography variant='h6' sx={styles.titleStyle}>
                Upload Projects
            </Typography>
            <Box sx={styles.flexBoxItem}>
                <Box>
                    <InputLabel sx={styles.label}>Account</InputLabel>
                    <Select
                    value={type === "reupload" ? data?.companyId : company} onChange={(e) => setCompany(e.target.value)}></Select>
                </Box>
            </Box>
        </Paper>
    </Modal>
  )
}

export default ProjectsAddModal