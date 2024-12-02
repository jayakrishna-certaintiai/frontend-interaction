import React, { useEffect, useState } from "react";
import { Box, Typography, TextField, InputLabel, TableCell } from "@mui/material";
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

function ProjectStatus({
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
                Project Status
            </Typography>
            {visibility && (
                <><Box sx={{ display: "flex", flexDirection: "column" }}>
                    <Box sx={styles.flexBoxItem}>
                        <EditableInput
                            label="Project Status"
                            value={editedValues.s_project_status}
                            onChange={(e) => handleEditChange("s_project_status", e.target.value)}
                            disabled={!editMode}
                            // required={true}
                            errors={errors.s_project_status}
                        />
                        <EditableInput
                            label="Employee Cost Status"
                            value={editedValues.s_fte_cost_status}
                            onChange={(e) => handleEditChange("s_fte_cost_status", e.target.value)}
                            disabled={!editMode}
                            // required={true}
                            errors={errors.s_fte_cost_status}
                        />
                        <EditableInput
                            label="Subcon Cost Status"
                            value={editedValues.s_subcon_cost_status}
                            onChange={(e) => handleEditChange("s_subcon_cost_status", e.target.value)}
                            disabled={!editMode}
                            // required={true}
                            errors={errors.s_subcon_cost_status}
                        />
                    </Box>
                    <Box sx={styles.flexBoxItem}>

                        <EditableInput
                            label="Survey Status"
                            value={editedValues.surveyStatus}
                            onChange={(e) => handleEditChange("surveyStatus", e.target.value)}
                            disabled={!editMode}
                            // required={true}
                            errors={errors.surveyStatus}
                        />
                        <EditableInput
                            label="Interaction Status"
                            value={editedValues.s_interaction_status}
                            onChange={(e) => handleEditChange("s_interaction_status", e.target.value)}
                            disabled={!editMode}
                            // required={true}
                            errors={errors.s_interaction_status}
                        />
                        <EditableInput
                            label="Technical Interview Status"
                            value={editedValues.s_technical_interview_status}
                            onChange={(e) => handleEditChange("s_technical_interview_status", e.target.value)}
                            disabled={!editMode}
                            // required={true}
                            errors={errors.s_technical_interview_status}
                        />
                    </Box>
                    <Box sx={styles.flexBoxItem}>
                        <EditableInput
                            label="Technical Summary Status"
                            value={editedValues.s_technical_summary_status}
                            onChange={(e) => handleEditChange("s_technical_summary_status", e.target.value)}
                            disabled={!editMode}
                            // required={true}
                            errors={errors.s_technical_summary_status}
                        />  <EditableInput
                            label="Financial Summary Status"
                            value={editedValues.s_financial_summary_status}
                            onChange={(e) => handleEditChange("s_financial_summary_status", e.target.value)}
                            disabled={!editMode}
                            // required={true}
                            errors={errors.s_financial_summary_status}
                        />
                        <EditableInput
                            label="Claims Form Status"
                            value={editedValues.s_claims_form_status}
                            onChange={(e) => handleEditChange("s_claims_form_status", e.target.value)}
                            disabled={!editMode}
                            // required={true}
                            errors={errors.s_claims_form_status}
                        />
                    </Box>
                    <Box sx={styles.flexBoxItem}>

                        <EditableInput
                            label="Final Review Status"
                            value={editedValues.s_final_review_status}
                            onChange={(e) => handleEditChange("s_final_review_status", e.target.value)}
                            disabled={!editMode}
                            // required={true}
                            errors={errors.s_final_review_status}
                        />
                        <EditableInput
                            label="Timesheet Status"
                            value={editedValues.s_timesheet_status}
                            onChange={(e) => handleEditChange("s_timesheet_status", e.target.value)}
                            disabled={!editMode}
                            // required={true}
                            errors={errors.s_timesheet_status}
                        />
                    </Box>
                    <Box sx={styles.flexBoxItem}>





                        {/* <EditableInput
            label="Employee Blended Rate Per Hour"
            value={editedValues.EmpBlendedRatePerHour}
            onChange={(e) =>
              handleEditChange("EmpBlendedRatePerHour", e.target.value)
            }
            disabled={!editMode}
            type="number"
          />
          <EditableInput
            label="Status"
            value={editedValues.projectStatus}
            onChange={(e) => handleEditChange("projectStatus", e.target.value)}
            disabled={!editMode}
            type="select"
            selectOptions={["Active", "Inactive"]?.map((client) => ({
              id: client,
              name: client,
            }))}
          />
        </Box>
        <Box sx={styles.flexBoxItem}>
          <EditableInput
            label="Account"
            value={editedValues.companyId}
            onChange={(e) => handleEditChange("companyId", e.target.value)}
            disabled={!editMode}
            type="select"
            selectOptions={clientData?.map((client) => ({
              id: client?.companyId,
              name: client?.companyName,
            }))}
            required={true}
            errors={errors.companyId}
          />
          <EditableInput
            label="Portfolio"
            value={editedValues.projectPortfolio}
            onChange={(e) =>
              handleEditChange("projectPortfolio", e.target.value)
            }
            disabled={!editMode}
            type="select"
            selectOptions={Portfolios?.map((item) => ({
              id: item.portfolioId,
              name: item.name,
            }))}
          />
          <EditableInput
            label="SPOC Name"
            value={editedValues.spocName}
            onChange={(e) =>
              handleEditChange("projectManagerId", e.target.value)
            }
            disabled={!editMode}
            type="select"
            selectOptions={Contacts?.map((item) => ({
              id: item.contactId,
              name: item.firstName + " " + item.lastName,
            }))}
          />
        </Box>
        <Box sx={styles.flexBoxItem}>
          <EditableInput
            label="Project Type"
            value={editedValues.projectType || ""}
            onChange={(e) => handleEditChange("projectType", e.target.value)}
            disabled={!editMode}
            type="select"
            selectOptions={["Software Development", "Software Testing"]?.map(
              (item) => ({
                id: item,
                name: item,
              })
            )}
          />
          <EditableInput
            label="Industry"
            value={editedValues.projectsIndustry}
            onChange={(e) =>
              handleEditChange("projectsIndustry", e.target.value)
            }
            disabled={!editMode}
            type="select"
            selectOptions={["Software", "Telecom"]?.map((item) => ({
              id: item,
              name: item,
            }))}
          />
          <EditableInput
            label="Fiscal Year"
            value={editedValues.accountingYear}
            onChange={(e) => handleEditChange("accountingYear", e.target.value)}
            disabled={!editMode}
            type="select"
            selectOptions={AccYears?.map((item) => ({
              id: item,
              name: item,
            }))}
          /> */}
                    </Box>
                    {/* <Box sx={styles.flexBoxItem2}>
          <div>
            <InputLabel sx={styles.label}>Description</InputLabel>
          </div>
          <TextField
            multiline
            rows={1}
            variant="outlined"
            sx={styles.inputStyle}
            value={editedValues.description}
            onChange={(e) => handleEditChange("description", e.target.value)}
            disabled={!editMode}
          />
        </Box> */}
                </Box>
                </>
            )}
        </Box>
    );
}

export default ProjectStatus;
