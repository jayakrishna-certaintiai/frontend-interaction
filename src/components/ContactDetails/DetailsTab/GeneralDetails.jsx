import React from "react";
import EditableInput from "../../Common/EditableInput";
import { Box, Typography } from "@mui/material";

const styles = {
  flexBox: {
    display: "flex",
    flexDirection: "column",
    borderBottom: "1px solid #E4E4E4",
    px: 2,
    pb: 2,
  },
  flexBoxItem: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 2,
    mt: 2,
  },
  textStyle: {
    fontWeight: 600,
    mt: 1,
  },
};

function GeneralDetails({ data, editMode, handleChange }) {
  return (
    <Box sx={{px:2, pb:1}}>
      <Typography sx={styles.textStyle}>General</Typography>
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box sx={styles.flexBoxItem}>
          <EditableInput
            label="First Name"
            value={data?.firstName || ""}
            onChange={(e) => handleChange("firstName", e.target.value)}
            disabled={!editMode}
          />
          <EditableInput
            label="Last Name"
            value={data?.lastName || ""}
            onChange={(e) => handleChange("lastName", e.target.value)}
            disabled={!editMode}
          />
          <EditableInput
            label="Email Address"
            value={data?.email || ""}
            onChange={(e) => handleChange("email", e.target.value)}
            disabled={!editMode}
          />
        </Box>
        <Box sx={styles.flexBoxItem}>
          <EditableInput
            label="Company Name"
            value={data?.companyName || ""}
            onChange={(e) => handleChange("companyName", e.target.value)}
            disabled={!editMode}
          />
          <EditableInput
            label="Employee Title"
            value={data?.employeeTitle || ""}
            onChange={(e) => handleChange("employeeTitle", e.target.value)}
            disabled={!editMode}
          />
          <EditableInput
            label="Language"
            value={data?.language || ""}
            onChange={(e) => handleChange("language", e.target.value)}
            disabled={!editMode}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default GeneralDetails;
