import React, { useEffect } from "react";
import { Box, Typography } from "@mui/material";
import EditableInput from "../../Common/EditableInput";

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

function BasicDetails({
  data,
  editMode,
  editedValues,
  handleEditChange,
  clientData,
  errors
}) {

  // useEffect(() => {
  //   if (data?.overview?.[0]?.companyName && clientData) {
  //     const matchedClient = clientData?.find(
  //       (client) => client?.companyName === data?.overview?.[0]?.companyName
  //     );
  //     if (matchedClient) {
  //       handleEditChange("companyId", matchedClient?.companyId);
  //     }
  //   }
  // }, [data, clientData, handleEditChange]);
  return (
    <Box sx={styles.flexBox}>
      <Typography sx={styles.textStyle}>Basic Details</Typography>
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box sx={styles.flexBoxItem}>
          <EditableInput
            label="Project Name"
            value={
              editMode
                ? editedValues.projectName
                : data?.overview?.[0]?.projectName || ""
            }
            onChange={(e) => handleEditChange("projectName", e.target.value)}
            disabled={!editMode}
            required={true}
            errors={errors.projectName}
          />
          <EditableInput
            label="Employee Blended Rate Per Hour"
            value={
              editMode
                ? editedValues.EmpBlendedRatePerHour
                : data?.overview?.[0]?.EmpBlendedRatePerHour || ""
            }
            onChange={(e) =>
              handleEditChange("EmpBlendedRatePerHour", e.target.value)
            }
            disabled={!editMode}
            type="number"
          />
          <EditableInput
            label="Status"
            value={
              editMode ? editedValues.status : data?.overview?.[0]?.status || ""
            }
            onChange={(e) => handleEditChange("status", e.target.value)}
            disabled={!editMode}
          />
        </Box>
        <Box sx={styles.flexBoxItem}>
          <EditableInput
            label="Client"
            value={editedValues.companyId} 
            onChange={(e) => handleEditChange("companyId", e.target.value)}
            disabled={!editMode}
            type="select"
            selectOptions={clientData?.map((client) => ({
              id: client?.companyId,
              name: client?.companyName,
            }))}
            required={true}
            errors={errors.companyId}
          />
          <EditableInput
            label="Portfolio"
            value={
              editMode
                ? editedValues.projectPortfolio
                : data?.overview?.[0]?.projectPortfolio || ""
            }
            onChange={(e) =>
              handleEditChange("projectPortfolio", e.target.value)
            }
            disabled={!editMode}
          />
          <EditableInput
            label="Project Manager"
            value={
              editMode
                ? editedValues.projectManager
                : data?.overview?.[0]?.projectManager || ""
            }
            onChange={(e) => handleEditChange("projectManager", e.target.value)}
            disabled={!editMode}
          />
        </Box>
        <Box sx={styles.flexBoxItem}>
          <EditableInput
            label="Project Type"
            value={
              editMode
                ? editedValues.projectType
                : data?.overview?.[0]?.projectType || ""
            }
            onChange={(e) => handleEditChange("projectType", e.target.value)}
            disabled={!editMode}
          />
          <EditableInput
            label="Industry"
            value={
              editMode
                ? editedValues.projectsIndustry
                : data?.overview?.[0]?.projectsIndustry || ""
            }
            onChange={(e) =>
              handleEditChange("projectsIndustry", e.target.value)
            }
            disabled={!editMode}
          />
          <EditableInput
            label="Accounting Year"
            value={
              editMode
                ? editedValues.accountingYear
                : data?.overview?.[0]?.accountingYear || ""
            }
            onChange={(e) => handleEditChange("accountingYear", e.target.value)}
            disabled={!editMode}
            type="number"
          />
        </Box>
      </Box>
    </Box>
  );
}

export default BasicDetails;
