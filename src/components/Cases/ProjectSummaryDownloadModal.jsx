import { Box, Button, IconButton, Modal, Paper, Typography } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react'
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { CaseContext } from '../../context/CaseContext';
import SpocSelectProjectModal from './SpocSelectProjectModal';
import AddSpocDetails from '../Common/AddSpocDetails';
import { BaseURL } from '../../constants/Baseurl';
import toast from 'react-hot-toast';
import axios from 'axios';
import { Authorization_header } from '../../utils/helper/Constant';
import DownloadDataModal from './DownloadDataModal';
import ProjectDownDataModal from './ProjectDownDataModal';
import DocumentTypeSelect from '../Documents/ModalComponents/DocumentSelect';
import DocumentFormatSelect from '../Documents/DocumentFormatSelect';


const token = localStorage.getItem("tokens");
const token_obj = JSON.parse(token);

const styles = {
    paperStyle: {
        boxShadow: "0px 3px 6px #0000001F",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        borderRadius: "20px",
        margin: "auto",
        maxWidth: "50%",
        width: 1200,
        height: "500",
        position: "absolute",
        transform: "translate(-0%, -0%)",
    },
    titleStyle: {
        mx: -6,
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
        alignItems: "center",
        justifyContent: "center",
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
    sectionStyle: { fontWeight: 600, px: 2, cursor: "pointer" },
    inputBase: {
        borderRadius: "20px",
        height: "40px",
        border: "1px solid #c4c4c4",
        pl: 1,
        mb: 0.5,
        width: "600px",
    },
    box1Style: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: 2,
        borderBottom: "1px solid #E4E4E4",
        alignItems: "center",
    },
    radioStyle: {
        "& .MuiSvgIcon-root": {
            fontSize: 20,
            color: "#00A398",
        },
    },
    labelStyle: { fontSize: "13px", fontWeight: 600 },
    divStyle: {
        display: "flex",
        padding: "0 20px",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "20px",
    },
    divTitleStyle: { fontSize: "13px", fontWeight: "600" },
    selStyle: {
        border: "1px solid #E4E4E4",
        px: 2,
        py: 0.5,
        borderRadius: "20px",
        fontSize: "13px",
        width: "180px",
        textAlign: "center",
    },
};
const documentType = ["pdf", "docx",];
const ProjectSummaryDownloadModal = ({ open, handleClose, updatePurpose, projects, postUpdate, TechnicalSummaryId }) => {
    const [selectedTechnicalSummaryId, setSelectedTechnicalSummaryId] = useState([]);
    const [spocDetails, setSpocDetails] = useState({ spocName: "", spocEmail: "" });
    const { detailedCase } = useContext(CaseContext);
    const [isVisible, setIsVisible] = useState(true);
    const [filteredSummary, setFilteredSummary] = useState([]);
    const [docTypeError, setDocTypeError] = useState("");
    const [doc, setDoc] = useState("");
    const [selectedDocumentType, setSelectedDocumentType] = useState(documentType[0]);

    useEffect(() => {
        setSelectedTechnicalSummaryId([]); // Reset on modal open
    }, [open]);

    const handleSelectTechnicalSummaryId = (checked) => {
        if (checked) {
            setSelectedTechnicalSummaryId([...selectedTechnicalSummaryId, TechnicalSummaryId]);
        } else {
            const updatedSummaryIds = selectedTechnicalSummaryId.filter(id => id !== TechnicalSummaryId);
            setSelectedTechnicalSummaryId(updatedSummaryIds);
        }
    };

    const getFilteredProjects = (filteredSummary) => {
        setFilteredSummary(filteredSummary);
    };

    const handleSelectAllProjects = (checked) => {
        if (checked) {
            const allSummaries = filteredSummary.map(pr =>
                updatePurpose === "Surveys" ? pr?.caseProjectId : updatePurpose === "Interactions" ? pr.interactionId : ""
            );
            setSelectedTechnicalSummaryId(allSummaries);
        } else {
            setSelectedTechnicalSummaryId([]);
        }
    };

    console.log("Filtered Projects:", filteredSummary);

    useEffect(() => {
        setSelectedTechnicalSummaryId([]); // Reset on modal open
    }, [open]);

    const handleDownload = async () => {
        if (filteredSummary.length === 0) {
            toast.error("Please select at least one project to download.");
            return;
        }

        try {
            const token = localStorage.getItem("tokens");
            const token_obj = JSON.parse(token);

            // Extract only the TechnicalSummaryId from the filteredSummary
            const currentTechnicalSummaryId = filteredSummary.length > 0
                ? filteredSummary.map(item => item.TechnicalSummaryId)
                : (TechnicalSummaryId ? [TechnicalSummaryId] : []);

            const currentDocumentType = selectedDocumentType;

            console.log("Selected Technical Summary IDs:", currentTechnicalSummaryId);

            const response = await axios.get(
                `${BaseURL}/api/v1/projects/download-technicalSummary-report`,
                {
                    headers: {
                        Authorization: `Bearer ${token_obj?.accessToken}`,
                    },
                    params: {
                        technicalSummaryId: JSON.stringify(currentTechnicalSummaryId),
                        documentType: currentDocumentType,
                    },
                    responseType: "blob",
                }
            );

            if (response.data) {
                const blob = new Blob([response.data], {
                    type: response.headers["content-type"],
                });
                const blobUrl = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = blobUrl;

                const contentDisposition = response.headers["content-disposition"];
                let fileName = "technical-summary-report";

                if (contentDisposition) {
                    fileName = contentDisposition.split("filename=")[1]?.replace(/"/g, "");
                }

                // Get the file extension from the selected documentType
                let fileExtension = "";
                switch (currentDocumentType) {
                    case "pdf":
                        fileExtension = ".pdf";
                        break;
                    case "docx":
                        fileExtension = ".docx";
                        break;
                    case "csv":
                        fileExtension = ".csv";
                        break;
                    default:
                        fileExtension = ".xlsx"; // Default to Excel if no match
                }

                link.download = `${fileName}${fileExtension}`;
                document.body.appendChild(link);
                link.click();
                link.remove();

                toast.success("File downloaded successfully.");
                handleClose();
            } else {
                toast.error("Failed to download. No data received.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Error downloading file.");
        }
    };

    return isVisible ? (
        <Modal
            open={open}
            onClose={handleClose}
            sx={styles.modalStyle}
            id="update-modal"
        >
            <Paper sx={styles.paperStyle}>
                <Box sx={{ ...styles.box1Style, py: 1 }}>
                    <Box sx={{ display: "flex", flexDirection: "column", width: "90%" }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", fontSize: "30px" }}>
                            <Typography
                                variant="h6"
                                sx={{ ...styles.titleStyle, fontSize: "20px", ml: 0.3 }}
                            >
                                Download Summary
                            </Typography>
                            <DocumentFormatSelect
                                docType={documentType}
                                doc={doc}
                                setDoc={setDoc}
                                error={docTypeError}
                                selectedDocumentType={selectedDocumentType}
                                setSelectedDocumentType={setSelectedDocumentType}
                            />
                            {/* <Box sx={{ padding: "5px 10px" }}>
                                <p>{detailedCase?.companyName}</p>
                            </Box> */}
                        </Box>
                    </Box>
                    <form>
                        <Box sx={{ height: "90%" }}>
                            <ProjectDownDataModal
                                projects={projects}
                                handleSelectProjects={handleSelectTechnicalSummaryId}
                                handleSelectAllProjects={handleSelectAllProjects}
                                updatePurpose={updatePurpose}
                                getFilteredProjects={getFilteredProjects}
                                documentType={documentType}
                                TechnicalSummaryId={TechnicalSummaryId}
                            />
                        </Box>
                        <Box
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                paddingLeft: "1rem",
                            }}
                        >
                            <Box>
                                <Typography>
                                    Selected {selectedTechnicalSummaryId?.length || 0} {updatePurpose} out of {filteredSummary?.length || 0}
                                </Typography>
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
                                    type="button"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleDownload();
                                        handleClose();
                                    }}
                                >
                                    Download
                                </Button>
                            </Box>
                        </Box>
                    </form>
                </Box>
            </Paper>
        </Modal>
    ) : null;
};

export default ProjectSummaryDownloadModal;
