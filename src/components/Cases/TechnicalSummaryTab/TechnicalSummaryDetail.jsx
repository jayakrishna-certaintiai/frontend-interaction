import React, { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import MultiLineTextField from "./../MultiLineTextField"

const TechnicalSummaryDetail = (handleShowSummaryListing) => {

    const [TechnicalSummaryId, setTechnicalSummaryId] = useState("");
    const [isEditable, setIsEditable] = useState(false);
    const [textValue, setTextValue] = useState("This is some dummy text to show in the text field.");

    const getTechnicalSummaryId = (id = null) => {
        console.log(id);
        setTechnicalSummaryId(id);
    }
    const handleEditClick = () => {
        setIsEditable(true);
    }

    const handleTextChange = (event) => {
        setTextValue(event.target.value);
    }

    const handleSaveClick = () => {
        setIsEditable(false);
    }
    return (
        <>
            <Box sx={{ margin: "10px 0" }}>
                <Typography sx={{ fontFamily: "Poppins", fontWeight: "500", fontSize: "1rem", lineHeight: "1.5px", marginLeft: "1.5rem", marginTop: "2.5rem", marginBottom: "2.5rem" }} > <span onClick={handleShowSummaryListing} style={{ color: "#29B1A8", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.textDecoration = 'underline'} onMouseLeave={(e) => e.target.style.textDecoration = 'none'} >Technical Summary</span>{">"}{TechnicalSummaryId}</Typography>
            </Box>
            <Box sx={{ width: "96%", marginLeft: "15px", border: "none" }}>
                <MultiLineTextField
                    width="20rem"
                    editable={isEditable}
                    value={textValue}
                    onChange={handleTextChange} />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'center', marginRight: '15px', marginTop: '5px', marginLeft: "10px", marginBottom: "8px" }}>
                <Button variant="contained" onClick={handleEditClick} sx={{ marginRight: '10px', background: "#29B1A8" }}>
                    Edit
                </Button>
                <Button variant="contained" onClick={handleSaveClick} sx={{ background: "#29B1A8" }}>
                    Save
                </Button>
            </Box>
        </>
    )
}
export default TechnicalSummaryDetail;