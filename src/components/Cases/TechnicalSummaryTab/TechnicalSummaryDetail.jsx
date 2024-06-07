import React, { useState, useEffect, useRef, useContext } from 'react';
import { Box, Typography, Button } from '@mui/material';
import EditMultiLineText from "./../TechnicalSummaryTab/EditMultiLineText";
import SummaryInfoboxTable from "../TechnicalSummaryTab/SummaryInfoboxTable"
import { BaseURL } from '../../../constants/Baseurl';
import axios from 'axios';
import { CaseContext } from '../../../context/CaseContext';

const TechnicalSummaryDetail = ({ handleShowSummaryListing, handleShowSummaryDetails, selectedSummaryId, summaryId, getTechnicalSummaryId }) => {
    const [TechnicalSummaryId, setTechnicalSummaryId] = useState("");
    const [isEditable, setIsEditable] = useState(false);
    const [textValue, setTextValue] = useState("");
    const [savedText, setSavedText] = useState("");
    const textFieldRef = useRef(null);
    const [summaryDetails, setSummaryDetails] = useState(null);
    const { detailedCase } = useContext(CaseContext);
    const [sumaryData, setSumaryData] = useState(null);
    const [filteredData, setFilteredData] = useState([]);

    const getSummaryDetailsById = async () => {
        try {
            const caseId = detailedCase.caseId
            const summaryId = selectedSummaryId;
            const response = await axios.get(`${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${summaryId}/summarydetails`);
            console.log(response?.data.data);
            setSumaryData(response?.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getSummaryDetailsById();
    }, [detailedCase?.summaryId])

    if (detailedCase && selectedSummaryId) {
        getSummaryDetailsById()
    }

    useEffect(() => {
        const saved = localStorage.getItem('technicalSummaryText');
        if (saved) {
            setTextValue(saved);
            setSavedText(saved);
        }
    }, []);

    useEffect(() => {
        if (isEditable && textFieldRef.current) {
            textFieldRef.current.focus();
        }
    }, [isEditable]);

    // const getTechnicalSummaryId = (id = null) => {
    //     setTechnicalSummaryId(id);
    // };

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
                    <span onClick={handleShowSummaryListing} style={{ color: "#29B1A8", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.textDecoration = 'underline'} onMouseLeave={(e) => e.target.style.textDecoration = 'none'}>Technical Summary :</span>{summaryId}
                </Typography>
            </Box>
            <Box>
                {/* <SummaryInfoboxTable summaryDetails={summaryDetails} /> */}
                <SummaryInfoboxTable handleShowSummaryDetails={handleShowSummaryDetails} getTechnicalSummaryId={getTechnicalSummaryId} rowData={filteredData} />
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
