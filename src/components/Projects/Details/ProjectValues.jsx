import React, { useEffect, useState } from "react";
import { Box, Typography, TextField, InputLabel, TableCell, Button } from "@mui/material";
import EditableInput from "../../Common/EditableInput";
import axios from "axios";
import { BaseURL } from "../../../constants/Baseurl";
import { Authorization_header } from "../../../utils/helper/Constant";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const AccYears = [
    "2010",
    "2011",
    "2012",
    "2013",
    "2014",
    "2015",
    "2016",
    "2017",
    "2018",
    "2019",
    "2020",
    "2021",
    "2022",
    "2023",
    "2024",
    "2025",
    "2026",
    "2027",
    "2028",
    "2029",
    "2030",
    "2031",
    "2032",
    "2033",
    "2034",
    "2035",
    "2036",
    "2037",
    "2038",
    "2039",
    "2040",
];

const styles = {
    flexBox: {
        display: "flex",
        flexDirection: "column",
        borderBottom: "1px solid #E4E4E4",
        px: 2,
    },
    flexBoxItem: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 2,
        mt: 2,
    },
    flexBoxItem2: {
        display: "flex",
        flexDirection: "column",
        // justifyContent: "space-between",
        // gap: 2,
        mt: 2,
    },
    textStyle: {
        fontWeight: 600,
        mt: 1,
        mb: 1
    },
    expandMoreIcon: {
        borderRadius: "50%",
        fontSize: "15px",
        backgroundColor: "#404040",
        color: "white",
        mr: 1,
        transition: "transform 0.3s ease",
    },
    label: {
        mb: 1,
        color: "#404040",
        fontSize: "14px",
    },
    inputStyle: {
        mb: 2,
        "& .MuiInputBase-root": {
            borderRadius: "20px",
        },
        width: "100%"
    },
};

function ProjectValues({
    getFieldStyles,
    data,
    editMode,
    editedValues,
    handleEditChange,
    clientData,
    errors,
}) {
    const [Contacts, setContacts] = useState([]);
    const [Portfolios, setPortfolios] = useState([]);
    const [visibility, setVisibility] = useState(false);

    const toggleVisibility = () => {
        setVisibility((prevVisibility) => !prevVisibility);
    };

    useEffect(() => {
        const fetchData = async () => {

            try {
                const response = await axios.get(
                    `${BaseURL}/api/v1/contacts/${localStorage.getItem("userid")}/1/get-contacts`, Authorization_header()
                );
                const response1 = await axios.get(
                    `${BaseURL}/api/v1/portfolios/${localStorage.getItem("userid")}/get-portfolios`, Authorization_header()
                );


                setContacts(response?.data?.data?.list);
                setPortfolios(response1?.data?.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchData();
    }, [localStorage?.getItem("keys")]);
    return (
        <Box sx={styles.flexBox}>
            <Typography sx={styles.textStyle} onClick={toggleVisibility}>
                <ExpandMoreIcon
                    sx={{
                        ...styles.expandMoreIcon,
                        transform: visibility ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                />
                Project Values
            </Typography>
            {visibility && (
                <>
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <Box sx={styles.flexBoxItem}>

                            <EditableInput
                                label="Project Cost - FTE"
                                value={editedValues.s_fte_cost}
                                onChange={(e) => handleEditChange("s_fte_cost", e.target.value)}
                                sx={getFieldStyles("s_fte_cost")}  // Pass the field name here
                                disabled={!editMode}
                                errors={errors.s_fte_cost}
                            />
                            <EditableInput
                                label="Project Cost - Subcon"
                                value={editedValues.s_subcon_cost}
                                onChange={(e) => handleEditChange("s_subcon_cost", e.target.value)}
                                sx={{
                                    ...styles.inputField,
                                    ...getFieldStyles("s_subcon_cost"),
                                }}
                                disabled={!editMode}
                                // required={true}
                                errors={errors.s_subcon_cost}
                            />
                            <EditableInput
                                label="Project Cost - Total"
                                value={editedValues.s_total_project_cost}
                                onChange={(e) => handleEditChange("s_total_project_cost", e.target.value)}
                                sx={{
                                    ...styles.inputField,
                                    ...getFieldStyles("s_total_project_cost"),
                                }}
                                disabled={!editMode}
                                // required={true}
                                errors={errors.s_total_project_cost}
                            />
                        </Box>
                        <Box sx={styles.flexBoxItem}>
                            <EditableInput
                                label="Project Hours - FTE"
                                value={editedValues.s_fte_hours}
                                onChange={(e) => handleEditChange("s_fte_hours", e.target.value)}
                                sx={{
                                    ...styles.inputField,
                                    ...getFieldStyles("projectName"),
                                }}
                                disabled={!editMode}
                                // required={true}
                                errors={errors.s_fte_hours}
                            />
                            <EditableInput
                                label="Project Hours - Subcon"
                                value={editedValues.s_subcon_hours}
                                onChange={(e) => handleEditChange("s_subcon_hours", e.target.value)}
                                sx={{
                                    ...styles.inputField,
                                    ...getFieldStyles("projectName"),
                                }}
                                disabled={!editMode}
                                // required={true}
                                errors={errors.s_subcon_hours}
                            />
                            <EditableInput
                                label="Project Hours - Total"
                                value={editedValues.s_total_hours}
                                onChange={(e) => handleEditChange("s_total_hours", e.target.value)}
                                disabled={!editMode}
                                // required={true}
                                errors={errors.s_total_hours}
                            />
                        </Box>
                        <Box sx={styles.flexBoxItem}>
                            <EditableInput
                                label="QRE - FTE"
                                value={editedValues.s_fte_qre_cost}
                                onChange={(e) => handleEditChange("s_fte_qre_cost", e.target.value)}
                                disabled={!editMode}
                                // required={true}
                                errors={errors.s_fte_qre_cost}
                            />
                            <EditableInput
                                label="QRE - Subcon"
                                value={editedValues.s_subcon_qre_cost}
                                onChange={(e) => handleEditChange("s_subcon_qre_cost", e.target.value)}
                                disabled={!editMode}
                                // required={true}
                                errors={errors.s_subcon_qre_cost}
                            />
                            <EditableInput
                                label="QRE - Total"
                                value={editedValues.s_qre_cost}
                                onChange={(e) => handleEditChange("s_qre_cost", e.target.value)}
                                disabled={!editMode}
                                // required={true}
                                errors={errors.s_qre_cost}
                            />
                        </Box>
                        <Box sx={styles.flexBoxItem}>
                            <EditableInput
                                label="QRE (%) - Potential"
                                value={editedValues.rndPotential}
                                onChange={(e) => handleEditChange("rndPotential", e.target.value)}
                                disabled={!editMode}
                                // required={true}
                                errors={errors.rndPotential}
                            />
                            <EditableInput
                                label="QRE (%) - Adjustment"
                                value={editedValues.s_rnd_adjustment}
                                onChange={(e) => handleEditChange("s_rnd_adjustment", e.target.value)}
                                disabled={!editMode}
                                // required={true}
                                errors={errors.s_rnd_adjustment}
                            />
                            <EditableInput
                                label="QRE (%) - Final"
                                value={editedValues.rndFinal}
                                onChange={(e) => handleEditChange("rndFinal", e.target.value)}
                                disabled={!editMode}
                                // required={true}
                                errors={errors.rndFinal}
                            />
                        </Box>
                    </Box>
                </>
            )}
        </Box>
    );
}

export default ProjectValues;
