import CancelIcon from "@mui/icons-material/Cancel";
import {
    Box,
    Modal,
    Paper,
    ToggleButton,
    ToggleButtonGroup,
    Typography,
} from "@mui/material";
import React, { useState } from "react";
import { createTheme, ThemeProvider } from '@mui/material/styles';

const styles = {
  paperStyle: {
    boxShadow: "0px 3px 6px #0000001F",
    display: "flex",
    flexDirection: "column",
    boxShadow: 3,
    borderRadius: "20px",
    margin: "auto",
    maxWidth: "90%",
    width: 600,
  },
  titleStyle: {
    textAlign: "left",
    fontWeight: 600,
    fontSize: "13px",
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
  buttonBox: {
    mt: 1,
    display: "flex",
    justifyContent: "flex-end",
    px: 2,
    mb: 2,
  },
  flexBox: {
    display: "flex",
    flexDirection: "column",
    borderBottom: "1px solid #E4E4E4",
  },
  flexBoxItem: {
    display: "flex",
    justifyContent: "space-between",
    mt: 1,
    px: 2,
  },
  label: {
    color: "#404040",
    fontSize: "14px",
  },
  inputBase: {
    borderRadius: "20px",
    height: "40px",
    border: "1px solid #E4E4E4",
    pl: 1,
    mb: 0.5,
  },
  expandMoreIcon: {
    borderRadius: "50%",
    fontSize: "15px",
    backgroundColor: "#404040",
    color: "white",
    mr: 1,
    transition: "transform 0.3s ease",
  },
  sectionStyle: { fontWeight: 600, px: 2, cursor: "pointer" },
  box1Style: {
    display: "flex",
    justifyContent: "space-between",
    p: 2,
    borderBottom: "1px solid #E4E4E4",
    alignItems: "center",
  },
  inputStyle: {
    borderRadius: "20px",
    width: "30%",
    height: "32px",
    border: "1px solid #9F9F9F",
    mr: 2,
  },
  containedButton: {
    borderRadius: "20px",
    height: "32px",
    textTransform: "capitalize",
    color: "white",
    backgroundColor: "#00A398",
    "&:hover": {
      backgroundColor: "#00A398",
    },
  },
  outlinedButton: {
    borderRadius: "20px",
    height: "32px",
    textTransform: "capitalize",
    color: "#00A398",
    borderColor: "#00A398",
    "&:hover": {
      borderColor: "#00A398",
      color: "#00A398",
    },
  },
};

const UserManagementModal = ({ open, handleClose }) => {
  const [alignment, setAlignment] = useState("web");

  const handleChange = (event, newAlignment) => {
    if (newAlignment !== null) {
      setAlignment(newAlignment);
    }
  };

  const theme = createTheme({
    palette: {
      ochre: {
        main: "#E3D026",
        light: "#E9DB5D",
        dark: "#A29415",
        contrastText: "#242105",
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <Modal open={open} onClose={handleClose} sx={styles.modalStyle}>
        <Paper sx={styles.paperStyle}>
          <Box sx={{ ...styles.box1Style, py: 1 }}>
            <Typography variant="h6" sx={styles.titleStyle}>
              Add User
            </Typography>
            <CancelIcon
              sx={{
                color: "#9F9F9F",
                cursor: "pointer",
                "&: hover": { color: "#FD5707" },
              }}
              onClick={handleClose}
            />
          </Box>
          <Box sx={{ ...styles.box1Style, py: 1 }}>
            <ToggleButtonGroup
              value={alignment}
              exclusive
              onChange={handleChange}
              aria-label="Platform"
              color="primary"
            //   sx={{bgcolor: "ochre.light"}}
            >
              <ToggleButton
                value="web"
                sx={
                  alignment === "web"
                    ? styles.containedButton
                    : styles.outlinedButton
                }
              >
                Web
              </ToggleButton>
              <ToggleButton
                value="android"
                sx={
                  alignment === "android"
                    ? styles.containedButton
                    : styles.outlinedButton
                }
              >
                Android
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Paper>
      </Modal>
    </ThemeProvider>
  );
};

export default UserManagementModal;
