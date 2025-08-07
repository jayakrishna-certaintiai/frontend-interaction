import {
    Box,
    Card,
    CardContent,
    Grid,
    Typography,
    Chip,
    Divider,
} from "@mui/material";
import React from "react";
import FormatDatetime from "../../../utils/helper/FormatDatetime";

const styles = {
    mainContainer: {
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        borderRadius: "20px",
        padding: "24px",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
        margin: "16px 0",
    },
    card: {
        background: "rgba(255, 255, 255, 0.95)",
        borderRadius: "16px",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
            transform: "translateY(-5px)",
            boxShadow: "0 15px 35px rgba(0, 0, 0, 0.2)",
        },
    },
    title: {
        fontWeight: 800,
        fontSize: "24px",
        textAlign: "center",
        color: "#fff",
        marginBottom: "20px",
        textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
    },
    fieldContainer: {
        marginBottom: "16px",
        padding: "12px",
        backgroundColor: "rgba(255, 255, 255, 0.8)",
        borderRadius: "12px",
        border: "1px solid #e0e0e0",
    },
    fieldLabel: {
        fontWeight: 600,
        fontSize: "12px",
        color: "#666",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        marginBottom: "4px",
    },
    fieldValue: {
        fontWeight: 500,
        fontSize: "16px",
        color: "#333",
        wordBreak: "break-word",
    },
    highlightedValue: {
        color: "#FD5707",
        fontWeight: 700,
    },
    chip: {
        backgroundColor: "#FD5707",
        color: "#fff",
        fontWeight: "bold",
        fontSize: "14px",
    },
};

function SummaryInfoboxTable({ summaryDetails }) {
    const formatValue = (value, isHighlighted = false) => {
        if (!value) return "N/A";
        return (
            <Typography sx={isHighlighted ? { ...styles.fieldValue, ...styles.highlightedValue } : styles.fieldValue}>
                {value}
            </Typography>
        );
    };

    return (
        <Box sx={styles.mainContainer}>
            <Typography sx={styles.title}>Technical Summary Overview</Typography>
            
            <Card sx={styles.card}>
                <CardContent>
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                            <Box sx={styles.fieldContainer}>
                                <Typography sx={styles.fieldLabel}>Technical Summary ID</Typography>
                                <Box display="flex" alignItems="center" gap={1}>
                                    <Chip 
                                        label={summaryDetails?.TechnicalSummaryId || "N/A"} 
                                        sx={styles.chip}
                                        size="small"
                                    />
                                </Box>
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box sx={styles.fieldContainer}>
                                <Typography sx={styles.fieldLabel}>Project Name</Typography>
                                {formatValue(summaryDetails?.projectName, true)}
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box sx={styles.fieldContainer}>
                                <Typography sx={styles.fieldLabel}>Project ID</Typography>
                                {formatValue(summaryDetails?.projectCode, true)}
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box sx={styles.fieldContainer}>
                                <Typography sx={styles.fieldLabel}>Created By</Typography>
                                {formatValue(summaryDetails?.createdBy)}
                            </Box>
                        </Grid>

                        <Grid item xs={12}>
                            <Divider sx={{ margin: "16px 0" }} />
                            <Box sx={styles.fieldContainer}>
                                <Typography sx={styles.fieldLabel}>Created On</Typography>
                                {formatValue(FormatDatetime(summaryDetails?.createdTime))}
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
}

export default SummaryInfoboxTable;