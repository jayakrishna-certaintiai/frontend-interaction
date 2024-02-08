import React, { useState } from "react";
import {
  Modal,
  Button,
  InputBase,
  InputLabel,
  Box,
  TextField,
  Typography,
  Paper,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AddIcon from "@mui/icons-material/Add";

const styles = {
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
    maxHeight: "90vh",
    overflowY: "auto",
    // scrollbarWidth: "none", // For Firefox
    // msOverflowStyle: "none", // For Internet Explorer 10+
    // "&::-webkit-scrollbar": {
    //   display: "none", // For WebKit browsers like Chrome and Safari
    // },
  },
  titleStyle: {
    borderBottom: "1px solid #E4E4E4",
    px: 2.5,
    textAlign: "left",
    fontWeight: 600,
    fontSize: "13px",
    py: 1,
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
    gap: 2,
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
};

const ProjectModal = ({ open, handleClose }) => {
  const [visibility, setVisibility] = useState({
    contact: false,
    additionalDetails: false,
    milestones: false,
  });

  const toggleVisibility = (key) => {
    setVisibility((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  return (
    <Modal open={open} onClose={handleClose} sx={styles.modalStyle}>
      <Paper sx={styles.paperStyle}>
        <Typography variant="h6" sx={styles.titleStyle}>
          Add New Project
        </Typography>

        <Box sx={styles.flexBox}>
          <Typography sx={{ fontWeight: 600, px: 2 }}>General</Typography>
          <Box sx={styles.flexBoxItem}>
            <Box>
              <InputLabel sx={styles.label}>Project Name</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Project ID</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Status</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
          <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
            <Box>
              <InputLabel sx={styles.label}>Client</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Portfolio</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Project Manager</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
          <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
            <Box>
              <InputLabel sx={styles.label}>Project Type</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Industry</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Accounting Year</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
          <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
            <Box>
              <InputLabel sx={styles.label}>
                Employee Blended Rate Per Hour
              </InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
        </Box>

        {/* Contact */}
        <Box sx={styles.flexBox}>
          <Typography
            sx={{ fontWeight: 600, px: 2 }}
            onClick={() => toggleVisibility("contact")}
          >
            <ExpandMoreIcon
              sx={{
                ...styles.expandMoreIcon,
                transform: visibility.contact
                  ? "rotate(180deg)"
                  : "rotate(0deg)",
              }}
            />
            Contact
          </Typography>
          {visibility.contact && (
            <>
              <Box sx={styles.flexBoxItem}>
                <Box>
                  <InputLabel sx={styles.label}>Kickoff</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>Deadline</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>Planned Duration</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
              </Box>
              <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
                <Box>
                  <InputLabel sx={styles.label}>Actual Start Date</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>Actual End Date</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>Actual Duration</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
              </Box>
            </>
          )}
        </Box>

        {/* Additional Details */}
        <Box sx={{ ...styles.flexBox }}>
          <Typography
            sx={{ fontWeight: 600, px: 2 }}
            onClick={() => toggleVisibility("additionalDetails")}
          >
            <ExpandMoreIcon
              sx={{
                ...styles.expandMoreIcon,
                transform: visibility.additionalDetails
                  ? "rotate(180deg)"
                  : "rotate(0deg)",
              }}
            />
            Additional Details
          </Typography>
          {visibility.additionalDetails && (
            <Box sx={{ px: 2, mt: 1 }}>
              <InputLabel sx={styles.label}>Description</InputLabel>
              <TextField
                multiline
                rows={1}
                sx={{ width: "100%", mb: 1 }}
                InputProps={{
                  style: {
                    borderRadius: "20px",
                  },
                }}
              />
              <InputLabel sx={styles.label}>Nature of Project</InputLabel>
              <TextField
                multiline
                rows={1}
                sx={{ width: "100%", mb: 1 }}
                InputProps={{
                  style: {
                    borderRadius: "20px",
                  },
                }}
              />
              <InputLabel sx={styles.label}>Technologies to be used</InputLabel>
              <TextField
                multiline
                rows={1}
                sx={{ width: "100%", mb: 1 }}
                InputProps={{
                  style: {
                    borderRadius: "20px",
                  },
                }}
              />
              <InputLabel sx={styles.label}>Accomplishment Criteria</InputLabel>
              <TextField
                multiline
                rows={1}
                sx={{ width: "100%", mb: 1 }}
                InputProps={{
                  style: {
                    borderRadius: "20px",
                  },
                }}
              />
            </Box>
          )}
        </Box>

        <Box sx={{ ...styles.flexBox, border: "none" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontWeight: 600, px: 2 }}
              onClick={() => toggleVisibility("milestones")}
            >
              <ExpandMoreIcon
                sx={{
                  ...styles.expandMoreIcon,
                  transform: visibility.milestones
                    ? "rotate(180deg)"
                    : "rotate(0deg)",
                }}
              />
              Milestones
            </Typography>
            {visibility.milestones && (
              <Button sx={{ color: "#00A398", textTransform: "capitalize" }}>
                <AddIcon style={styles.iconStyle} />
                Add Milestone
              </Button>
            )}
          </Box>
          {visibility.milestones && (
            <>
              <Box sx={styles.flexBoxItem}>
                <Box>
                  <InputLabel sx={styles.label}>Milestone Name</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>Start Date</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>End Date</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
              </Box>
              <Box sx={styles.flexBoxItem}>
                <Box>
                  <InputLabel sx={styles.label}>Milestone Name</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>Start Date</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>End Date</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
              </Box>
              <Box sx={styles.flexBoxItem}>
                <Box>
                  <InputLabel sx={styles.label}>Milestone Name</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>Start Date</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>End Date</InputLabel>
                  <InputBase type="text" sx={styles.inputBase} />
                </Box>
              </Box>
            </>
          )}
        </Box>

        <Box sx={styles.buttonBox}>
          <Button
            variant="contained"
            sx={styles.buttonStyle}
            onClick={handleClose}
          >
            Cancel
          </Button>
          <Button variant="contained" sx={styles.uploadButtonStyle}>
            Add Project
          </Button>
        </Box>
      </Paper>
    </Modal>
  );
};

export default ProjectModal;
