import { Box, IconButton, Modal, Paper, Typography } from "@mui/material";
import EditMultiLineText from "../../TechnicalSummaryTab/EditMultiLineText";
import { useEffect, useState } from "react";
import { Close } from "@mui/icons-material";
import SummaryInfoboxTable from "../../TechnicalSummaryTab/SummaryInfoboxTable";
import axios from "axios";
import { BaseURL } from "../../../../constants/Baseurl";
import { Authorization_header } from "../../../../utils/helper/Constant";
import TypographyDemo from "../../../Common/TypographyDemo";

const styles = {
    paperStyle: {
        boxShadow: "0px 3px 6px #0000001F",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        borderRadius: "20px",
        margin: "auto",
        maxWidth: "90%",
        width: 1200,
        height: "800",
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

const TechSummaryModal = ({ open, handleClose, projectId, textFieldRef }) => {
    const [isVisible, setIsVisible] = useState(open);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsVisible(open);
    }, [open]);

    const handleTextChange = () => {
        console.log("Text changed");
    }

    const getSummaryDetails = async () => {
        setIsLoading(true);
        try {
            const queryParams = new URLSearchParams();
            queryParams.append("projectId", projectId);
            const response = await axios.get(`${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/summary?${queryParams}`, Authorization_header());
            console.log(response);
            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            console.error(err);
        }
    };

    useEffect(() => {
        if (isVisible) {
            getSummaryDetails();
        }
    }, [projectId, isVisible]);

    const textValue = "<h2>Lloyds Banking Group-Fraud Labs 2023</h2>\n<h3>Brief project description</h3>\n<p>No Information Available</p>\n<h3>Problem statement being addressed</h3>\n<p>No Information Available</p>\n<h3>Description of technology used or developed</h3>\n<p>No Information Available</p>\n<h3>Required Resources</h3>\n<p>No Information Available</p>\n<h3>Team Members and Roles</h3>\n<p>No Information Available</p>\n<h3>Milestones</h3>\n<p>No Information Available</p>\n<h3>Key Challenges and Focus Areas</h3>\n<p>No Information Available</p>\n<h3>Details of experimentation and documentation</h3>\n<p>No Information Available</p>\n<h3>Scalability and Future Growth</h3>\n<p>No Information Available</p>\n<h3>Progress Tracking and Reporting</h3>\n<p>No Information Available</p>\n<h3>Project Timeline</h3>\n<p>No Information Available</p>\n<h3>Commentary on research and development involved that can be established based on given information</h3>\n<p>No Information Available</p>\n";

    return isVisible && (
        <Modal open={open} onClose={handleClose}
            sx={styles.modalStyle}
            id="update-modal" >
            <Paper sx={styles.paperStyle}>
                <Box sx={{ ...styles.box1Style, py: 1 }}>
                    <IconButton onClick={handleClose} sx={{ position: "absolute", top: "5px", right: "5px" }} aria-label="close">
                        <Close />
                    </IconButton>
                    <Box sx={{ display: "flex", flexDirection: "column", width: "90%" }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", fontSize: "30px" }}>
                            <Typography variant="h6" sx={{ ...styles.titleStyle, fontSize: "20px" }}>
                                Technical Summary
                            </Typography>
                        </Box>
                        {isLoading ? <TypographyDemo /> : <>
                            <SummaryInfoboxTable />
                            <Box sx={{ width: "96%", marginLeft: "15px", border: "none" }}>
                                <EditMultiLineText
                                    width="20rem"
                                    editable={false}
                                    value={textValue}
                                    onChange={handleTextChange}
                                    inputRef={textFieldRef}
                                />
                            </Box>
                        </>}
                    </Box>
                </Box>
            </Paper>
        </Modal>
    )
};

export default TechSummaryModal;