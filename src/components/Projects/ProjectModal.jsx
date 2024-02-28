import AddIcon from "@mui/icons-material/Add";
import CancelIcon from "@mui/icons-material/Cancel";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Box,
  Button,
  InputLabel,
  Modal,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useFormik } from "formik";
import React, { useContext, useEffect, useState } from "react";
import * as yup from "yup";
import { BaseURL } from "../../constants/Baseurl";
import { AuthContext } from "../../context/AuthProvider";
import { ProjectContext } from "../../context/ProjectContext";
import InputBox from "../Common/InputBox";

const validationSchema = yup.object({
  projectName: yup
    .string("Enter your Project Name")
    .required("Project Name is required"),
  companyId: yup
    .string("Enter your Company Id")
    .required("Company Id is required"),
  projectManager: yup
    .string("Enter your Project Manager")
    .required("Project Manager is required"),
  accountingYear: yup
    .string("Enter your Accounting Year")
    .required("Accounting Year is required"),
});

const styles = {
  paperStyle: {
    boxShadow: "0px 3px 6px #0000001F",
    display: "flex",
    flexDirection: "column",
    gap: 2,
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
  topBoxStyle: {
    borderBottom: "1px solid #E4E4E4",
    px: 2.5,
    textAlign: "left",
    py: 1,
  },
};

const ProjectModal = ({ open, handleClose, comId = "" }) => {
  const [visibility, setVisibility] = useState({
    contact: false,
    additionalDetails: false,
    milestones: false,
  });
  const { fetchProjects } = useContext(ProjectContext);
  const { authState } = useContext(AuthContext);

  const toggleVisibility = (key) => {
    setVisibility((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  const addProjectFormik = useFormik({
    initialValues: {
      projectId: "", //
      status: "", //
      companyId: "", //
      projectName: "", //
      projectManager: "", //
      description: "", //
      projectPortfolio: "", //
      projectType: "", //
      accountingYear: "", //
      projectsIndustry: "", //
      EmpBlendedRatePerHour: "", //
      plannedDuration: "", //kickoff,deadline missing
      kickoff: "",
      deadline: "",
      actualStartDate: "", //
      actualEndDate: "", //
      actualDuration: "", //
      natureofProject: "",
      techStack: "",
      successCriteria: "",
      milestoneName: "", //
      startDate: "", //
      endDate: "", //
    },

    validationSchema: validationSchema,
    onSubmit: (values) => {
      addProject(values);
    },
  });
  const addMilestoneFormik = useFormik({
    initialValues: {
      milestones: [{ milestoneName: "", startDate: "", endDate: "" }],
    },

    onSubmit: (values) => {
      addMilestones(values.milestones);
      console.log("milestones", values);
    },
  });

  const addMilestone = () => {
    const newMilestone = { milestoneName: "", startDate: "", endDate: "" };
    addMilestoneFormik.setFieldValue("milestones", [
      ...addMilestoneFormik.values.milestones,
      newMilestone,
    ]);
  };

  const handleCombinedSubmit = () => {
    addProjectFormik.submitForm();
    addMilestoneFormik.submitForm();

    if (addProjectFormik.isValid && addMilestoneFormik.isValid) {
      console.log("Both forms submitted successfully");
    }
  };

  const addProject = async (values) => {
    try {
      const response1 = await axios.post(
        `${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/${
          authState?.userInfo?.companyId
        }/add-project`,
        values
      );
      console.log(response1.data.data);
      if (response1?.data?.success) {
        handleClose();
        fetchProjects();
      }
      alert(response1?.data?.message);
    } catch (error) {
      console.error(error);
    }
  };

  const addMilestones = async (values) => {
    const projectId = addProjectFormik.values.projectId;
    const companyIdToBe = comId !== "" ? comId : authState?.userInfo?.companyId;
    for (const milestone of values) {
      try {
        const response1 = await axios.post(
          `${BaseURL}/api/v1/projects/${localStorage.getItem(
            "userid"
          )}/${companyIdToBe}/${projectId}/add-new-milestone`,
          milestone
        );
        console.log(response1.data.data);
      } catch (error) {
        console.error(error);
      }
    }
  };
  useEffect(() => {
    console.log(addProjectFormik.values);
  }, [addProjectFormik.values]);
  return (
    <Modal open={open} onClose={handleClose} sx={styles.modalStyle}>
      <Paper sx={styles.paperStyle}>
        <Box
          sx={{
            ...styles.topBoxStyle,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" sx={styles.titleStyle}>
            Add New Project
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
        <form onSubmit={addProjectFormik.handleSubmit}>
          <Box sx={styles.flexBox}>
            <Typography sx={{ fontWeight: 600, px: 2 }}>
              Basic Details
            </Typography>
            <Box sx={styles.flexBoxItem}>
              <InputBox
                label="Project Name"
                name="projectName"
                formik={addProjectFormik}
                required={true}
              />
              <InputBox
                label="Employee Blended Rate Per Hour"
                name="EmpBlendedRatePerHour"
                formik={addProjectFormik}
              />
              <InputBox
                label="Status"
                name="status"
                formik={addProjectFormik}
              />
              {/* <SelectBox
                label="Status"
                name="status"
                formik={addProjectFormik}
                selectOptions={["Active", "Deactive"]?.map((item) => ({
                  id: item,
                  name: item,
                }))}
              /> */}
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <InputBox
                label="Client"
                name="companyId"
                formik={addProjectFormik}
                required={true}
              />
              <InputBox
                label="Portfolio"
                name="projectPortfolio"
                formik={addProjectFormik}
              />
              <InputBox
                label="Project Manager"
                name="projectManager"
                formik={addProjectFormik}
                required={true}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <InputBox
                label="Project Type"
                name="projectType"
                formik={addProjectFormik}
              />
              <InputBox
                label="Industry"
                name="projectsIndustry"
                formik={addProjectFormik}
              />
              <InputBox
                type="number"
                label="Accounting Year"
                name="accountingYear"
                formik={addProjectFormik}
                required={true}
              />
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
              Project Timeline
            </Typography>
            {visibility.contact && (
              <>
                <Box sx={styles.flexBoxItem}>
                  <InputBox
                    type="date"
                    label="Kickoff"
                    name="kickoff"
                    formik={addProjectFormik}
                  />
                  <InputBox
                    type="date"
                    label="Deadline"
                    name="deadline"
                    formik={addProjectFormik}
                  />
                  <InputBox
                    type="number"
                    label="Planned Duration"
                    name="plannedDuration"
                    formik={addProjectFormik}
                  />
                </Box>
                <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
                  <InputBox
                    type="date"
                    label="Actual Start Date"
                    name="actualStartDate"
                    formik={addProjectFormik}
                  />
                  <InputBox
                    type="date"
                    label="Actual End Date"
                    name="actualEndDate"
                    formik={addProjectFormik}
                  />
                  <InputBox
                    type="number"
                    label="Actual Duration"
                    name="actualDuration"
                    formik={addProjectFormik}
                  />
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
                  name="description"
                  type="text"
                  value={addProjectFormik.values.description}
                  onChange={addProjectFormik.handleChange}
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
                  name="natureofProject"
                  type="text"
                  value={addProjectFormik.values.natureofProject}
                  onChange={addProjectFormik.handleChange}
                />
                <InputLabel sx={styles.label}>
                  Technologies to be used
                </InputLabel>
                <TextField
                  multiline
                  rows={1}
                  sx={{ width: "100%", mb: 1 }}
                  InputProps={{
                    style: {
                      borderRadius: "20px",
                    },
                  }}
                  name="techStack"
                  type="text"
                  value={addProjectFormik.values.techStack}
                  onChange={addProjectFormik.handleChange}
                />
                <InputLabel sx={styles.label}>
                  Accomplishment Criteria
                </InputLabel>
                <TextField
                  multiline
                  rows={1}
                  sx={{ width: "100%", mb: 1 }}
                  InputProps={{
                    style: {
                      borderRadius: "20px",
                    },
                  }}
                  name="successCriteria"
                  type="text"
                  value={addProjectFormik.values.successCriteria}
                  onChange={addProjectFormik.handleChange}
                />
              </Box>
            )}
          </Box>
        </form>

        <form onSubmit={addMilestoneFormik.handleSubmit}>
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
                <Button
                  sx={{ color: "#00A398", textTransform: "capitalize" }}
                  onClick={addMilestone}
                >
                  <AddIcon style={styles.iconStyle} />
                  Add Milestone
                </Button>
              )}
            </Box>
            {visibility.milestones && (
              <>
                {addMilestoneFormik?.values?.milestones?.map(
                  (milestone, index) => (
                    <Box key={index} sx={styles.flexBoxItem}>
                      <InputBox
                        label="Milestone Name"
                        name={`milestones[${index}].milestoneName`}
                        formik={addMilestoneFormik}
                      />
                      <InputBox
                        type="date"
                        label="Start Date"
                        name={`milestones[${index}].startDate`}
                        formik={addMilestoneFormik}
                      />
                      <InputBox
                        type="date"
                        label="End Date"
                        name={`milestones[${index}].endDate`}
                        formik={addMilestoneFormik}
                      />
                    </Box>
                  )
                )}
              </>
            )}
          </Box>
        </form>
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
            onClick={handleCombinedSubmit}
          >
            Add Project
          </Button>
        </Box>
      </Paper>
    </Modal>
  );
};

export default ProjectModal;
