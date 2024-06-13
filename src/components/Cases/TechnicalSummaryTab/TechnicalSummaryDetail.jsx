import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button } from '@mui/material';
import EditMultiLineText from "./../TechnicalSummaryTab/EditMultiLineText";
import SummaryInfoboxTable from "../TechnicalSummaryTab/SummaryInfoboxTable"
import axios from 'axios';
import { BaseURL } from '../../../constants/Baseurl';

const TechnicalSummaryDetail = ({ handleShowSummaryListing, projectId }) => {
    const [TechnicalSummaryId, setTechnicalSummaryId] = useState("");
    const [isEditable, setIsEditable] = useState(false);
    const [textValue, setTextValue] = useState("");
    const [savedText, setSavedText] = useState("");
    const textFieldRef = useRef(null);
    const [summaryDetails, setSummaryDetails] = useState(null);

    // localhost:8081/api/v1/case/275f37fec11411eebf180242ac100010/ea582c24-a18f-4deb-9735-20ea17d94e4a/summarylist
    // const response = await axios.get(`${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${detailedCase.caseId}/summarylist`);


    const getSummaryDetails = async () => {
        try {
            const response = await axios.get(`${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/${projectId}/summary`);
            console.log("Response...", response.data.data);
            setTextValue(response.data.data[0].TechnicalSummary);
            setSavedText(response.data.data[0].TechnicalSummary);
            setSummaryDetails(response.data.data[0]);
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        getSummaryDetails();
    }, []);

    useEffect(() => {
        setTechnicalSummaryId(summaryDetails?.TechnicalSummaryId);
    }, [summaryDetails])


    useEffect(() => {
        if (isEditable && textFieldRef.current) {
            textFieldRef.current.focus();
        }
    }, [isEditable]);

    const getTechnicalSummaryId = (id = null) => {
        setTechnicalSummaryId(id);
    };

    const handleEditClick = () => {
        setIsEditable(true);
    };

    const handleTextChange = (event) => {
        setTextValue(event.target.value);
    };

    const handleSaveClick = () => {
        setSavedText(textValue);
        setIsEditable(false);
        // Save text to local storage
        localStorage.setItem('technicalSummaryText', textValue);
    };

    return (
        <>
            <Box sx={{ margin: "10px 0" }}>
                <Typography sx={{ fontFamily: "Poppins", fontWeight: "500", fontSize: "1rem", lineHeight: "1.5px", marginLeft: "1.5rem", marginTop: "1.5rem", marginBottom: "1.5rem" }}>
                    <span onClick={handleShowSummaryListing} style={{ color: "#29B1A8", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.textDecoration = 'underline'} onMouseLeave={(e) => e.target.style.textDecoration = 'none'}>Technical Summary{" < "}</span>{TechnicalSummaryId}
                </Typography>
            </Box>
            <Box>
                <SummaryInfoboxTable summaryDetails={summaryDetails} />
            </Box>
            <Box sx={{ width: "96%", marginLeft: "15px", border: "none" }}>
                <EditMultiLineText
                    width="20rem"
                    editable={isEditable}
                    value={textValue}
                    onChange={handleTextChange}
                    inputRef={textFieldRef}
                />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginRight: '50%', marginTop: '5px', marginLeft: "40px", marginBottom: "8px" }}>
                {isEditable ? (
                    <Button variant="contained" onClick={handleSaveClick} sx={{
                        backgroundColor: "#29B1A8",
                        '&:hover': {
                            backgroundColor: "#29B1A8",
                        },
                    }}>
                        Save
                    </Button>
                ) : (
                    <Button variant="contained" onClick={handleEditClick} sx={{
                        backgroundColor: "#29B1A8",
                        '&:hover': {
                            backgroundColor: "#29B1A8",
                        },
                    }}>
                        Edit
                    </Button>
                )}
            </Box>
        </>
    );
};

export default TechnicalSummaryDetail;
