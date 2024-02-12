import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import EditableInput from "../../Common/EditableInput";
import FormatDatetime from "../../../utils/helper/FormatDatetime";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const styles = {
  flexBox: {
    display: "flex",
    flexDirection: "column",
    borderBottom: "1px solid #E4E4E4",
    px: 2,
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
    display: "flex",
    alignItems: "center",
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

function ProjectTimeline({ data, editMode, editedValues, handleEditChange }) {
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
        Project Timeline
      </Typography>
      {visibility && (
        <>
          <Box sx={styles.flexBoxItem}>
            <EditableInput
              label="Kickoff Date"
              value={
                editMode
                  ? editedValues.kickoffDate
                  : FormatDatetime(data?.overview?.[0]?.kickoffDate) || ""
              }
              onChange={(e) => handleEditChange("kickoffDate", e.target.value)}
              disabled
              type="date"
            //   disabled={!editMode}
            />
            <EditableInput
              label="Deadline Date"
              value={
                editMode
                  ? editedValues.deadlineDate
                  : FormatDatetime(data?.overview?.[0]?.deadlineDate) || ""
              }
              onChange={(e) => handleEditChange("deadlineDate", e.target.value)}
              disabled
              type="date"
            //   disabled={!editMode}
            />
            <EditableInput
              label="Planned Duration"
              value={
                editMode
                  ? editedValues.plannedDuration
                  : data?.overview?.[0]?.plannedDuration || ""
              }
              onChange={(e) =>
                handleEditChange("plannedDuration", e.target.value)
              }
              disabled={!editMode}
              type="number"
            />
          </Box>
          <Box sx={styles.flexBoxItem}>
            <EditableInput
              label="Actual Start Date"
              value={
                editMode
                  ? editedValues.actualStartDate
                  : FormatDatetime(data?.overview?.[0]?.actualStartDate) || ""
              }
              onChange={(e) =>
                handleEditChange("actualStartDate", e.target.value)
              }
              disabled={!editMode}
              type="date"
            />
            <EditableInput
              label="Actual End Date"
              value={
                editMode
                  ? editedValues.actualEndDate
                  : FormatDatetime(data?.overview?.[0]?.actualEndDate) || ""
              }
              onChange={(e) =>
                handleEditChange("actualEndDate", e.target.value)
              }
              disabled={!editMode}
              type="date"
            />
            <EditableInput
              label="Actual Duration"
              value={
                editMode
                  ? editedValues.actualDuration
                  : data?.overview?.[0]?.actualDuration || ""
              }
              onChange={(e) =>
                handleEditChange("actualDuration", e.target.value)
              }
              disabled={!editMode}
              type="number"
            />
          </Box>
        </>
      )}
    </Box>
  );
}

export default ProjectTimeline;
