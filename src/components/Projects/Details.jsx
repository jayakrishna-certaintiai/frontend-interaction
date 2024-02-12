import React, { useEffect, useState } from "react";
import UpdationDetails from "../Common/UpdationDetails";
import { Box } from "@mui/material";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import BasicDetails from "./Details/BasicDetails";
import ProjectTimeline from "./Details/ProjectTimeline";
import AdditionalDetails from "./Details/AdditionalDetails";
import Milestones from "./Details/Milestones";

const styles = {
  mainBox: {
    borderTop: "1px solid #E4E4E4",
    p: 1,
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
};

function Details({ data, latestUpdateTime, modifiedBy }) {
  console.log("data", data);
  const [editMode, setEditMode] = useState(false);
  const [editedValues, setEditedValues] = useState({
    projectName: data?.overview?.[0]?.projectName || "",
    status: data?.overview?.[0]?.status || "",
    projectPortfolio: data?.overview?.[0]?.projectPortfolio || "",
    projectManager: data?.overview?.[0]?.projectManager || "",
    projectType: data?.overview?.[0]?.projectType || "",
    projectsIndustry: data?.overview?.[0]?.projectsIndustry || "",
    accountingYear: data?.overview?.[0]?.accountingYear || "",
    natureofProject: data?.overview?.[0]?.natureofProject || "",
    EmpBlendedRatePerHour: data?.overview?.[0]?.EmpBlendedRatePerHour || "",
    plannedDuration: data?.overview?.[0]?.plannedDuration || "",
    actualStartDate: data?.overview?.[0]?.actualStartDate || "",
    actualEndDate: data?.overview?.[0]?.actualEndDate || "",
    actualDuration: data?.overview?.[0]?.actualDuration || "",
    successCriteria: data?.overview?.[0]?.successCriteria || "",
    techStack: data?.overview?.[0]?.techStack || "",
    description: data?.overview?.[0]?.description || "",
  });

  useEffect(() => {
    setEditedValues({
      projectName: data?.overview?.[0]?.projectName || "",
      status: data?.overview?.[0]?.status || "",
      projectPortfolio: data?.overview?.[0]?.projectPortfolio || "",
      projectManager: data?.overview?.[0]?.projectManager || "",
      projectType: data?.overview?.[0]?.projectType || "",
      projectsIndustry: data?.overview?.[0]?.projectsIndustry || "",
      accountingYear: data?.overview?.[0]?.accountingYear || "",
      natureofProject: data?.overview?.[0]?.natureofProject || "",
      EmpBlendedRatePerHour: data?.overview?.[0]?.EmpBlendedRatePerHour || "",
      plannedDuration: data?.overview?.[0]?.plannedDuration || "",
      actualStartDate: data?.overview?.[0]?.actualStartDate || "",
      actualEndDate: data?.overview?.[0]?.actualEndDate || "",
      actualDuration: data?.overview?.[0]?.actualDuration || "",
      successCriteria: data?.overview?.[0]?.successCriteria || "",
      techStack: data?.overview?.[0]?.techStack || "",
      description: data?.overview?.[0]?.description || "",
    });
  }, [data]);

  const handleEditChange = (field, value) => {
    setEditedValues((prevValues) => ({
      ...prevValues,
      [field]: value,
    }));
  };

  const handleEditClick = async () => {
    if (editMode) {
      try {
        const response = await axios.put(
          `${BaseURL}/api/v1/projects/001/${data?.overview?.[0]?.companyId}/${data?.overview?.[0]?.projectId}/edit-project`,
          editedValues
        );
        console.log("Data updated successfully:", response.data);
        // You may want to update the state or perform other actions after successful update
      } catch (error) {
        console.error("Error updating data:", error);
        // Handle error scenarios
      } finally {
        // Disable edit mode after making the PUT request
        setEditMode(false);
      }
    } else {
      // Toggle the edit mode
      setEditMode(true);
    }
  };

  // Inside the Details component
  const handleSaveMilestones = async (newMilestones) => {
    // Loop through newMilestones and post each to the API
    for (const milestone of newMilestones) {
      try {
        const response = await axios.post(
          `${BaseURL}/api/v1/projects/001/${data?.overview?.[0]?.companyId}/${data?.overview?.[0]?.projectId}/add-new-milestone`,
          milestone,
          { headers: { "Content-Type": "application/json" } } // Assuming JSON content type
        );
        console.log("Milestone added successfully:", response.data);
      } catch (error) {
        console.error("Error adding milestone:", error);
      }
    }
  };

  return (
    <>
      <Box sx={styles.mainBox}>
        <UpdationDetails
          handleEditClick={handleEditClick}
          edit={editMode}
          latestUpdateTime={latestUpdateTime}
          modifiedBy={modifiedBy}
        />
      </Box>

      <BasicDetails
        data={data}
        editMode={editMode}
        editedValues={editedValues}
        handleEditChange={handleEditChange}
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
    </>
  );
}

export default Details;
