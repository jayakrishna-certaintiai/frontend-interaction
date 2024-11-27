import { Box, Button, IconButton, Modal, Paper, Typography } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react'
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { CaseContext } from '../../context/CaseContext';
import SpocSelectProjectModal from './SpocSelectProjectModal';
import ProjectDownDataModal from "./ProjectDownDataModal"
import AddSpocDetails from '../Common/AddSpocDetails';
import { BaseURL } from '../../constants/Baseurl';
import toast from 'react-hot-toast';
import axios from 'axios';
import { Authorization_header } from '../../utils/helper/Constant';
import DocumentFormatSelect from '../Documents/DocumentFormatSelect';
import DownloadDataModal from './DownloadDataModal';


const token = localStorage.getItem("tokens");
const token_obj = JSON.parse(token);

const styles = {
    paperStyle: {
        boxShadow: "none",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        borderRadius: "20px",
        margin: "auto",
        width: 600,
        height: "800",
        position: "absolute",
        transform: "translate(-0%, -0%)",
        border: "none",
        borderBottom: "1px solid #E4E4E4",
    },
    titleStyle: {
        // mx: -6,
        textAlign: "left",
        fontWeight: 600,
        fontSize: "110px",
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
        pl: -15,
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
const DownloadModal = ({ open, usedfor, handleClose, updatePurpose, projects, postUpdate, }) => {
    const [selectedSummary, setSelectedSummary] = useState([]);
    const [summaryError, setSummaryError] = useState("");
    const [isVisible, setIsVisible] = useState(true);
    const [filteredSummary, setFilteredSummary] = useState([]);
    const [docTypeError, setDocTypeError] = useState("");
    const [selectedDocumentType, setSelectedDocumentType] = useState(documentType[0]);

    useEffect(() => {
        setSelectedDocumentType([]);
        setSelectedSummary([]);
    }, [open]);
    useEffect(() => {
        if (selectedSummary.length > 0) {
            setSummaryError("");
        }
    }, [selectedSummary]);

    const handleSelectSummary = (projectId, checked) => {
        if (checked) {
            setSelectedSummary([...selectedSummary, projectId]);
            setSummaryError("");
        } else {
            const updateSummary = selectedSummary.filter(pr => pr !== projectId);
            setSelectedSummary(updateSummary);
        }
    }

    const getFilteredSummary = (filteredSummary) => {
        setFilteredSummary(filteredSummary);
    }

    const handleSelectAllSummary = (checked) => {
        if (checked) {
            const allSummary = filteredSummary.map(pr => (updatePurpose === "Surveys" ? pr?.caseProjectId : updatePurpose === "Summary" ? pr.TechnicalSummaryId : ""))
            setSelectedSummary(allSummary);
            setSummaryError("");
        } else {
            setSelectedSummary([]);
        }
    }

    console.log("documenterror", docTypeError);

    const handleDownload = async () => {
        let isValid = true;
        if (!selectedDocumentType || selectedDocumentType?.length === 0) {
            setDocTypeError("Please select document format!");
            isValid = false;
        } else {
            setDocTypeError("");
        }
        if (selectedSummary?.length === 0) {
            setSummaryError("Please select at least one summary to download.");
            isValid = false;
        } else {
            setSummaryError("");
        }
        if (!isValid) return;

        try {
            const token = localStorage.getItem("tokens");
            const token_obj = JSON.parse(token);
            const currentDocumentType = selectedDocumentType;
            const response = await axios.get(
                `${BaseURL}/api/v1/projects/download-technicalSummary-report`,
                {
                    headers: {
                        Authorization: `Bearer ${token_obj?.accessToken}`,
                    },
                    params: {
                        technicalSummaryIds: JSON.stringify(selectedSummary),
                        format: currentDocumentType,
                    },
                    responseType: "blob",
                }
            );
            if (response.data) {
                const blob = new Blob([response.data], {
                    type: "application/zip",
                });
                const blobUrl = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = blobUrl;

                const contentDisposition = response.headers["content-disposition"];
                let fileName = "technical-summary-report.zip";
                if (contentDisposition) {
                    fileName = contentDisposition
                        .split("filename=")[1]?.replace(/"/g, "") || fileName;
                }
                link.download = fileName;
                document.body.appendChild(link);
                link.click();
                link.remove();

                toast.success("File downloaded successfully.");
                handleClose();
                postUpdate();
            } else {
                toast.error("Failed to download. No data received.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Error downloading file.");
        }
    };
    const handleDocumentTypeChange = (type) => {
        setSelectedDocumentType(type);
        if (type) {
            setDocTypeError("");
        }
    };

    const handleCloseModal = () => {
        setDocTypeError("");
        setSummaryError("");
        setSelectedDocumentType(documentType[0]);
        setSelectedSummary([]);
        handleClose();
    };

    return isVisible ? (
        <Modal open={open} onClose={(event) => {
            handleCloseModal();
            setSelectedDocumentType(documentType[0]);
        }}
            sx={styles.modalStyle}
            id="update-modal"
        >
            <Paper sx={styles.paperStyle}>
                <Box sx={{ ...styles.box1Style, py: 1, }}>
                    <Box sx={{ display: "flex", flexDirection: "column", py: 1, ml: 3, width: "96%", alignItems: "left", justifyContent: "flex-start", mb: -2, }}>
                        <Typography
                            variant="h6"
                            sx={{ ...styles.titleStyle, fontSize: "15px", mb: 0, borderBottom: "1px solid #E4E4E4", width: "100%", }}
                        >
                            Download Summary
                        </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", ml: 6, mt: 1 }}>
                        <DocumentFormatSelect
                            docType={documentType}
                            error={docTypeError}
                            selectedDocumentType={selectedDocumentType}
                            setSelectedDocumentType={handleDocumentTypeChange}
                            sx={{ marginBottom: 20 }}
                            usedfor={usedfor}
                        />
                    </Box>
                    <form>
                        <Box sx={{ height: "90%" }}>

                            <DownloadDataModal
                                projects={projects}
                                handleSelectSummary={handleSelectSummary}
                                handleSelectAllSummary={handleSelectAllSummary}
                                updatePurpose={updatePurpose}
                                getFilteredSummary={getFilteredSummary}
                                documentType={documentType}
                            />
                            {summaryError && (
                                <Typography color="error" sx={{ mt: 1 }}>
                                    {summaryError}
                                </Typography>
                            )}
                        </Box>
                        <Box style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingLeft: "1rem" }}>
                            <Box><Typography>Selected {selectedSummary?.length || 0} {updatePurpose} out of {filteredSummary?.length || 0}</Typography></Box>
                            <Box sx={styles.buttonBox}>
                                <Button variant='contained' sx={styles.buttonStyle} onClick={handleCloseModal}>Cancel</Button>
                                <Button variant='contained' sx={styles.uploadButtonStyle} type='submit' onClick={(e) => {
                                    e.preventDefault();
                                    handleDownload();
                                }}>Download</Button>
                            </Box>
                        </Box>
                    </form>
                </Box>
            </Paper>
        </Modal>
    ) : (null
    );
}

export default DownloadModal
