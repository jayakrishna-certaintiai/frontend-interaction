import React, { useEffect, useState } from "react";
import {
  Modal,
  Button,
  InputLabel,
  Box,
  Typography,
  Paper,
  Checkbox,
} from "@mui/material";
import { GoUpload } from "react-icons/go";
import CancelIcon from "@mui/icons-material/Cancel";
import CustomAutocomplete from "../Common/CustomAutocomplete";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";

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
    textAlign: "left",
    fontWeight: 600,
    fontSize: "13px",
  },
  topBoxStyle: {
    borderBottom: "1px solid #E4E4E4",
    px: 2.5,
    textAlign: "left",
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
  headerCheckboxStyle: {
    color: "#00A398",
    "&.Mui-checked": { color: "#00A398" },
  },
};

const DocumentsModal = ({
  open,
  handleClose,
  handleSubmit,
  type,
  data,
  clients,
  docType,
}) => {
  const [files, setFiles] = useState([]);
  const [fileNames, setFileNames] = useState([]);
  const [company, setCompany] = useState("");
  const [companyId, setCompanyId] = useState(null);
  const [project, setProject] = useState("");
  const [projectId, setProjectId] = useState(null);
  const [doc, setDoc] = useState("");
  const [isProjectEnabled, setIsProjectEnabled] = useState(false);
  const [companyProjects, setCompanyProjects] = useState(null);

  const onFormSubmit = (e) => {
    e.preventDefault();
    if (type === "upload" && files.length > 0 && companyId && doc) {
      const submissionData = {
        files,
        companyId,
        doc,
        relatedTo: isProjectEnabled && projectId ? "projects" : "clients",
        relationId: isProjectEnabled && projectId ? projectId : companyId,
      };

      handleSubmit(submissionData)
        .then(() => {
          resetForm(); 
        })
        .catch((error) => {
          console.error("Submission error", error);
        });
    } else {
      console.log("Error: Missing required submission data.");
    }
  };

  const resetForm = () => {
    setFiles([]);
    setFileNames([]);
    setCompany("");
    setCompanyId(null);
    setProject("");
    setProjectId(null);
    setDoc("");
    setIsProjectEnabled(false);
  };

  const handleCheckboxChange = (event) => {
    setIsProjectEnabled(event.target.checked);
  };

  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);
    if (selectedFiles.length > 0) {
      setFiles(selectedFiles);
      setFileNames(selectedFiles.map((file) => file.name));
    }
  };

  const handleClearFile = () => {
    setFiles([]);
    setFileNames([]);
    document.getElementById("file-input").value = "";
  };

  const handleFileDrop = (event) => {
    event.preventDefault();
    const droppedFiles = Array.from(event.dataTransfer.files);
    if (droppedFiles.length > 0) {
      setFiles(droppedFiles);
      setFileNames(droppedFiles.map((file) => file.name));
    }
  };

  useEffect(() => {
    setCompanyId(
      clients?.find((client) => client?.companyName === company)?.companyId
    );
    setProjectId(
      companyProjects?.find((proj) => proj?.projectName === project)?.projectId
    );
  }, [company, project]);

  const fetchData = async () => {
    try {
      if (companyId) {
        const response3 = await axios.get(
          `${BaseURL}/api/v1/company/${localStorage.getItem(
            "userid"
          )}/${companyId}/get-projects-by-company`
        );
        setCompanyProjects(response3.data.data);
      } else {
        console.error("companyId not available in data object");
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [companyId]);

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
            Upload Document
          </Typography>
          <CancelIcon
            sx={{ color: "#9F9F9F", cursor: "pointer" }}
            onClick={handleClose}
          />
        </Box>
        <Box sx={styles.flexBoxItem}>
          <Box>
            <InputLabel sx={styles.label}>Client</InputLabel>
            <CustomAutocomplete
              label=""
              placeholder="Select Client"
              options={clients?.map((client) => client?.companyName) ?? []}
              value={company}
              onChange={(event, newValue) => {
                setCompany(newValue ?? "");
              }}
              inputValue={company}
              onInputChange={(event, newInputValue) => {
                setCompany(newInputValue ?? "");
              }}
              disabled={type === "reupload"}
            />
          </Box>

          <Box>
            <InputLabel sx={{ ...styles.label, mt: -1.7, mb: -1 }}>
              <Checkbox
                sx={styles.headerCheckboxStyle}
                checked={isProjectEnabled}
                onChange={handleCheckboxChange}
              />{" "}
              Project
            </InputLabel>
            <CustomAutocomplete
              label=""
              placeholder="Select Project"
              options={
                companyProjects?.map((project) => project?.projectName) ?? []
              }
              value={project}
              onChange={(event, newValue) => {
                setProject(newValue ?? "");
              }}
              inputValue={project}
              onInputChange={(event, newInputValue, reason) => {
                if (reason === "input") setProject(newInputValue ?? "");
                if (reason === "clear") setProject("");
              }}
              disabled={!isProjectEnabled || type === "reupload"}
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>Document Type</InputLabel>
            <CustomAutocomplete
              label=""
              placeholder="Select Document Type"
              options={docType?.map((doc) => doc) ?? []}
              value={doc}
              onChange={(event, newValue) => {
                setDoc(newValue ?? "");
              }}
              inputValue={doc}
              onInputChange={(event, newInputValue) => {
                setDoc(newInputValue ?? "");
              }}
              disabled={type === "reupload"}
            />
          </Box>
        </Box>
        <Typography sx={{ px: 2, mb: -2, fontWeight: 600 }}>
          Upload Document
        </Typography>
        <Box
          sx={styles.uploadBoxStyle}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={(e) => e.preventDefault()}
          onDrop={handleFileDrop}
        >
          <Box
            sx={styles.innerBox}
            onClick={() => {
              const fileInput = document.getElementById("file-input");
              fileInput.value = "";
              fileInput.click();
            }}
          >
            <input
              id="file-input"
              type="file"
              hidden
              multiple
              onChange={handleFileChange}
            />
            <GoUpload style={styles.iconStyle} />
            <Typography sx={{ color: "#00A398" }}>Upload</Typography>
            <Typography sx={{ color: "#9F9F9F" }}>
              (Drag and drop your file)
            </Typography>
            <Typography sx={{ color: "#9F9F9F" }}>
              or{" "}
              <span style={{ color: "#00A398", textDecoration: "underline" }}>
                select a file
              </span>{" "}
              from your computer
            </Typography>
            {fileNames?.length > 0 && (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                {fileNames?.map((name, index) => (
                  <Box
                    key={index}
                    sx={{ display: "flex", alignItems: "center", mb: 1 }}
                  >
                    <Typography variant="body2" sx={{ flexGrow: 1 }}>
                      {name}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
          {fileNames?.length > 0 && (
            <Button color="error" onClick={handleClearFile}>
              Clear
            </Button>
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
          <Button
            variant="contained"
            sx={styles.uploadButtonStyle}
            onClick={onFormSubmit}
          >
            Upload
          </Button>
        </Box>
      </Paper>
    </Modal>
  );
};

export default DocumentsModal;
