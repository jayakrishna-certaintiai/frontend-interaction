import { Box, Button, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react'
import MultiLineTextField from '../MultiLineTextField';
import axios from 'axios';
import { BaseURL } from '../../../constants/Baseurl';

const styles = {
    buttonStyle: {
        mr: 1,
        ml: 14,
        borderRadius: "20px",
        textTransform: "capitalize",
        backgroundColor: "#9F9F9F",
        color: "white",
        "&:hover": { backgroundColor: "#9F9F9F" }
    }
}




const CaseInteractionDetails = ({ handleShowInteractionListing, interactionId }) => {
    const [message, setMessage] = useState("");
    const [questionAnswers, setQuestionAnswers] = useState([]);

    const getInteractionDetails = async () => {
        const response = await axios.get(`${BaseURL}/api/v1/projects/${localStorage?.getItem("userid")}/${interactionId}/interaction`)
        console.log(response);
        setMessage(response?.data?.data?.message);
        setQuestionAnswers(response?.data?.data?.interactionDetails)
        console.log("response", response?.data?.data?.interactionDetails);
    };
    // useEffect(() => {
    //     getInteractionDetails();
    // }, [])
    useEffect(() => {
        getInteractionDetails();
    }, [interactionId]);

    return (
        <>
            <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
                <Box>
                    <Typography sx={{ fontFamily: "Poppins", fontWeight: "400", fontSize: "1rem", lineHeight: "1.5px", marginLeft: "1.5rem", marginTop: "0.5rem", cursor: "pointer", '&:hover': { textDecoration: 'underline', }, }} onClick={handleShowInteractionListing}>Interactions {">"} {interactionId}</Typography>
                    <Typography sx={{ fontFamily: "Poppins", fontWeight: "400", fontSize: "0.7rem", marginLeft: "1.5rem", marginTop: "0.5rem" }}>Project {">"} Proj0003 {" "} {message}</Typography>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: "10px", padding: "10px", maxHeight: "calc(100vh - 300px)", overflowY: "auto" }}>
                        {questionAnswers?.map((qn) => (
                            <Box sx={{ display: "flex", flexDirection: "column", boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px", marginBottom: "10px", padding: "10px", borderRadius: "5px" }} key={qn?.id}>
                                <Box width={"97%"}>{qn?.question}</Box>
                                <Box width={"97%"}>
                                    <MultiLineTextField value={qn?.answer} width="10rem" />
                                </Box>
                            </Box>
                        ))}
                    </Box>
                </Box>
            </Box>
        </>
    )
}

export default CaseInteractionDetails;