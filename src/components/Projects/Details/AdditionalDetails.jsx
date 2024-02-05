import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  InputLabel,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const styles = {
  flexBox: {
    display: "flex",
    flexDirection: "column",
    borderBottom: "1px solid #E4E4E4",
    px: 2,
  },
  textStyle: {
    fontWeight: 600,
    mt: 1,
  },
  inputStyle: {
    mb: 2,
    "& .MuiInputBase-root": {
      borderRadius: "20px",
    },
  },
  label: {
    mb: 1,
    color: "#404040",
    fontSize: "14px",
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

function AdditionalDetails({ data, editMode, editedValues, handleEditChange }) {
  const [visibility, setVisibility] = useState(false);

  const toggleVisibility = () => {
    setVisibility((prevVisibility) => !prevVisibility);
  };

  return (
    <Box sx={styles.flexBox}>
      <Typography sx={styles.textStyle} onClick={toggleVisibility}>
          <ExpandMoreIcon
            sx={{
              ...styles.expandMoreIcon,
              transform: visibility ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        Additional Details
      </Typography>

      {visibility && (
        <>
          <InputLabel sx={styles.label}>Description</InputLabel>
          <TextField
            multiline
            rows={1}
            variant="outlined"
            sx={styles.inputStyle}
            value={
              editMode
                ? editedValues.description
                : data?.overview?.[0]?.description || ""
            }
            onChange={(e) => handleEditChange("description", e.target.value)}
            disabled={!editMode}
          />

          <InputLabel sx={styles.label}>Nature of Project</InputLabel>
          <TextField
            multiline
            rows={1}
            variant="outlined"
            sx={styles.inputStyle}
            value={
              editMode
                ? editedValues.natureofProject
                : data?.overview?.[0]?.natureofProject || ""
            }
            onChange={(e) =>
              handleEditChange("natureofProject", e.target.value)
            }
            disabled={!editMode}
          />

          <InputLabel sx={styles.label}>Technologies to be used</InputLabel>
          <TextField
            multiline
            rows={1}
            variant="outlined"
            sx={styles.inputStyle}
            value={
              editMode
                ? editedValues.techStack
                : data?.overview?.[0]?.techStack || ""
            }
            onChange={(e) => handleEditChange("techStack", e.target.value)}
            disabled={!editMode}
          />

          <InputLabel sx={styles.label}>Accomplishment Criteria</InputLabel>
          <TextField
            multiline
            rows={1}
            variant="outlined"
            sx={styles.inputStyle}
            value={
              editMode
                ? editedValues.successCriteria
                : data?.overview?.[0]?.successCriteria || ""
            }
            onChange={(e) =>
              handleEditChange("successCriteria", e.target.value)
            }
            disabled={!editMode}
          />
        </>
      )}
    </Box>
  );
}

export default AdditionalDetails;
