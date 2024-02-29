import React, { useContext, useEffect, useState } from "react";
import UpdationDetails from "../Common/UpdationDetails";
import { Box, Button, Typography } from "@mui/material";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import BasicDetails from "./Details/BasicDetails";
import ProjectTimeline from "./Details/ProjectTimeline";
import AdditionalDetails from "./Details/AdditionalDetails";
import Milestones from "./Details/Milestones";
import { ClientContext } from "../../context/ClientContext";
import EditIcon from "@mui/icons-material/Edit";
import toast, { Toaster } from "react-hot-toast";

const styles = {
  mainBox: {
    display: "flex",
    justifyContent: "space-between",
    px: 2,
    py: 1,
    borderTop: "1px solid #E4E4E4",
  },
  textStyle: { fontWeight: 600, px: 2, mt: 1 },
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
  updateInfo: {
    color: "#9F9F9F",
    fontSize: "12px",
  },
  editButton: {
    borderRadius: "20px",
    backgroundColor: "#00A398",
    color: "white",
    textTransform: "capitalize",
    height: "30px",
    "&:hover": { backgroundColor: "#00A398" },
  },
  editIcon: {
    fontSize: "20px",
    mr: 1,
  },
};

function Details({ data, latestUpdateTime, modifiedBy, fetchData }) {
  const [editMode, setEditMode] = useState(false);
  const { clientData } = useContext(ClientContext);
  const [errors, setErrors] = useState({});

  const [editedValues, setEditedValues] = useState({
    projectName: data?.overview?.[0]?.projectName || null,
    status: data?.overview?.[0]?.status || null,
    companyId: data?.overview?.[0]?.companyId || null,
    projectPortfolio: data?.overview?.[0]?.projectPortfolio || null,
    projectManager: data?.overview?.[0]?.projectManager || null,
    projectType: null,
    projectsIndustry: data?.overview?.[0]?.projectsIndustry || null,
    accountingYear: data?.overview?.[0]?.accountingYear || null,
    natureofProject: data?.overview?.[0]?.natureofProject || null,
    EmpBlendedRatePerHour: data?.overview?.[0]?.EmpBlendedRatePerHour || null,
    plannedDuration: data?.overview?.[0]?.plannedDuration || 0,
    actualStartDate: data?.overview?.[0]?.actualStartDate || null,
    actualEndDate: data?.overview?.[0]?.actualEndDate || null,
    actualDuration: data?.overview?.[0]?.actualDuration || 0,
    successCriteria: data?.overview?.[0]?.successCriteria || null,
    techStack: data?.overview?.[0]?.techStack || null,
    description: data?.overview?.[0]?.description || null,
  });

  useEffect(() => {
    setEditedValues({
      projectName: data?.overview?.[0]?.projectName || null,
      companyId: data?.overview?.[0]?.companyId || null,
      status: data?.overview?.[0]?.status || null,
      projectPortfolio: data?.overview?.[0]?.projectPortfolio || null,
      projectManager: data?.overview?.[0]?.projectManager || null,
      projectType: null,
      projectsIndustry: data?.overview?.[0]?.projectsIndustry || null,
      accountingYear: data?.overview?.[0]?.accountingYear || null,
      natureofProject: data?.overview?.[0]?.natureofProject || null,
      EmpBlendedRatePerHour: data?.overview?.[0]?.EmpBlendedRatePerHour || null,
      plannedDuration: data?.overview?.[0]?.plannedDuration || 0,
      actualStartDate: data?.overview?.[0]?.actualStartDate || null,
      actualEndDate: data?.overview?.[0]?.actualEndDate || null,
      actualDuration: data?.overview?.[0]?.actualDuration || 0,
      successCriteria: data?.overview?.[0]?.successCriteria || null,
      techStack: data?.overview?.[0]?.techStack || null,
      description: data?.overview?.[0]?.description || null,
    });
  }, [data]);

  const handleEditChange = (field, value) => {
    setEditedValues((prevValues) => ({
      ...prevValues,
      [field]: value,
    }));
  };

  const handleEditClick = async () => {
    let newErrors = {};

    if (!editedValues.projectName.trim())
      newErrors.projectName = "Project Name is required";
    if (!editedValues.companyId.trim())
      newErrors.companyId = "Client is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    } else {
      if (editMode) {
        toast.promise(
          (async () => {
            try {
              const response = await axios.put(
                `${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/${
                  data?.overview?.[0]?.companyId
                }/${data?.overview?.[0]?.projectId}/edit-project`,
                editedValues
              );
              console.log("Data updated successfully:", response.data);
              if (response.data.success) {
                setErrors({});
                fetchData();
              }
              return response;
            } catch (error) {
              console.error("Error updating data:", error);
              throw error.response
                ? error.response
                : new Error("Network or server error");
            } finally {
              setErrors({});
              setEditMode(false);
            }
          })(),
          {
            loading: "Editing project details...",
            success: (response) =>
              response.data.message || "Project details edited successfully",
            error: (response) =>
              response.data.error.message ||
              "Failed to editing project details.",
          }
        );
      } else {
        setEditMode(true);
      }
    }
  };

  const handleSaveMilestones = async (newMilestones) => {
    for (const milestone of newMilestones) {
      try {
        const response = await axios.post(
          `${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/${
            data?.overview?.[0]?.companyId
          }/${data?.overview?.[0]?.projectId}/add-new-milestone`,
          milestone,
          { headers: { "Content-Type": "application/json" } }
        );
        alert(response.data.message);
        console.log("Milestone added successfully:", response.data);
      } catch (error) {
        console.error("Error adding milestone:", error);
      }
    }
  };
  return (
    <>
      <Box sx={styles.mainBox}>
        <Box>
          <Typography sx={styles.updateInfo}>
            Updated {latestUpdateTime}
          </Typography>
          <Typography sx={styles.updateInfo}>
            Updated by: {modifiedBy}
          </Typography>
        </Box>
        {editMode ? (
          <div style={{ display: "flex", gap: "20px" }}>
            <Button
              variant="contained"
              sx={styles.editButton}
              onClick={() => setEditMode(false)}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={styles.editButton}
              onClick={() => handleEditClick()}
            >
              Save Changes
            </Button>
          </div>
        ) : (
          <Button
            variant="contained"
            startIcon={<EditIcon sx={styles.editIcon} />}
            sx={styles.editButton}
            onClick={() => setEditMode(true)}
          >
            Edit
          </Button>
        )}
      </Box>

      <BasicDetails
        data={data}
        editMode={editMode}
        editedValues={editedValues}
        handleEditChange={handleEditChange}
        clientData={clientData}
        errors={errors}
      />
      <ProjectTimeline
        data={data}
        editMode={editMode}
        editedValues={editedValues}
        handleEditChange={handleEditChange}
      />

      {/* Additional Details */}
      <AdditionalDetails
        data={data}
        editMode={editMode}
        editedValues={editedValues}
        handleEditChange={handleEditChange}
      />
      <Milestones
        milestones={data?.milestones}
        onSaveMilestones={handleSaveMilestones}
      />
      <Toaster />
    </>
  );
}

export default Details;
