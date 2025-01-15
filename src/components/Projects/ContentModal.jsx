import { Box, IconButton, Modal, Paper, Typography } from "@mui/material";
import EditMultiLineText from "../Cases/TechnicalSummaryTab/EditMultiLineText";
import { useEffect, useState } from "react";
import { Close } from "@mui/icons-material";
import SummaryInfoboxTable from "../Cases/TechnicalSummaryTab/SummaryInfoboxTable";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";
import { Authorization_header } from "../../utils/helper/Constant";
import TypographyDemo from "../Common/TypographyDemo";
import { useLocation } from "react-router-dom";
import noTechSummary from "../../assets/No tech summary (2).webp";

const styles = {
    paperStyle: {
        boxShadow: "0px 3px 6px #0000001F",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        borderRadius: "20px",
        margin: "auto",
        maxWidth: "90%",
        width: 1000,
        maxHeight: "80vh",
        position: "absolute",
    },
    titleStyle: {
        mt: 2,
        mb: -4,
        textAlign: "center",
        fontWeight: 600,
        fontSize: "13px",
    },
    modalStyle: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    contentContainer: {
        flex: 1,
        padding: "18px",
    },
    box1Style: {},
    noTechSummaryContainer: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        textAlign: "center",
        padding: "20px",
    },
};

const ContentModal = ({ open, handleClose, projectId, Sequence, textFieldRef }) => {
    const [isVisible, setIsVisible] = useState(open);
    const [isLoading, setIsLoading] = useState(false);
    const [showTechSummary, setShowTechSummary] = useState(false);
    const [textValue, setTextValue] = useState("");

    useEffect(() => {
        setIsVisible(open);
    }, [open]);

    const handleTextChange = () => {
        console.warn("Text changed");
    };

    const getSummaryDetails = async () => {
        setIsLoading(true);
        try {
            const queryParams = new URLSearchParams();
            queryParams.append("sequence_no", Sequence);
            queryParams.append("projectId", projectId);

            const response = await axios.get(
                `${BaseURL}/api/v1/projects/getRnDContentBySequence?${queryParams}`,
                Authorization_header()
            );

            // Log the full response object for debugging
            console.log("API Response:", response);

            // Extract content from the response
            const responseData = response?.data?.content;

            // Log the content to verify what is coming through
            console.log("Response Content:", responseData);

            // Check if content is available and has any non-whitespace characters
            if (responseData && responseData.trim().length > 0) {
                // Handle new lines if needed
                const formattedContent = responseData.replace(/\n/g, "<br />");

                setTextValue(formattedContent || "");
                setShowTechSummary(true); // Show summary if content is valid
            } else {
                setTextValue("");
                setShowTechSummary(false); // Show no content available
            }

            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            console.error("Error fetching data:", err);
            setShowTechSummary(false); // In case of error, no content should be shown
        }
    };


    useEffect(() => {
        if (isVisible) {
            getSummaryDetails();
        }
    }, [projectId, isVisible]);

    console.log("textValue", textValue);
    console.log("showTechSummary", showTechSummary);

    return (
        isVisible && (
            <Modal open={open} onClose={handleClose} sx={styles.modalStyle} id="update-modal">
                <Paper sx={styles.paperStyle}>
                    <Box sx={{ py: 1 }}>
                        <IconButton
                            onClick={handleClose}
                            sx={{ position: "absolute", top: "5px", right: "5px" }}
                            aria-label="close"
                        >
                            <Close />
                        </IconButton>
                        <Box sx={{ width: "100%" }}>
                            <Typography variant="h6" sx={{ ...styles.titleStyle, fontSize: "20px" }}>
                                Project Content
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={styles.contentContainer}>
                        {isLoading ? (
                            <TypographyDemo />
                        ) : showTechSummary ? (
                            <EditMultiLineText
                                width="20rem"
                                editable={false}
                                value={textValue}
                                onChange={handleTextChange}
                                inputRef={textFieldRef}
                            />
                        ) : (
                            <Box sx={styles.noTechSummaryContainer}>
                                <Typography variant="body1" sx={{ mb: 2 }}>
                                    No Content Available
                                </Typography>
                                {/* You can uncomment and use this to show an image */}
                                {/* <img
                                    src={noTechSummary}
                                    alt="No Content"
                                    style={{
                                        maxWidth: "100%",
                                        height: "auto",
                                        borderRadius: "10px",
                                    }}
                                    onError={(e) => {
                                        e.target.onerror = null; // Prevent infinite loop
                                        e.target.src = "fallback-image-url.webp"; // Replace with a fallback image URL
                                    }}
                                /> */}
                            </Box>
                        )}
                    </Box>
                </Paper>
            </Modal>
        )
    );
};

export default ContentModal;
