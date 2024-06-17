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




const CaseInteractionDetails = ({handleShowInteractionListing, interactionId, projectId}) => {
    const [questions, setQuestions] = useState([
        {
            "id": 1,
            "question": "What is the capital of France?",
            "answer": "Paris"
        },
        {
            "id": 2,
            "question": "What is 2 + 2?",
            "answer": "4"
        },
        {
            "id": 3,
            "question": "What is the boiling point of water?",
            "answer": "100°C"
        },
        {
            "id": 4,
            "question": "Who wrote 'To Kill a Mockingbird'?",
            "answer": "Harper Lee"
        },
        {
            "id": 5,
            "question": "What is the largest planet in our solar system?",
            "answer": "Jupiter"
        },
        {
            "id": 6,
            "question": "What is the chemical symbol for gold?",
            "answer": "Au"
        },
        {
            "id": 7,
            "question": "Who painted the Mona Lisa?",
            "answer": "Leonardo da Vinci"
        },
        {
            "id": 8,
            "question": "What is the speed of light in vacuum?",
            "answer": "299,792,458 meters per second"
        },
        {
            "id": 9,
            "question": "What is the hardest natural substance on Earth?",
            "answer": "Diamond"
        },
        {
            "id": 10,
            "question": "Who is the author of the Harry Potter series?",
            "answer": "J.K. Rowling"
        }
    ]);

    useEffect(() => {
        getInteractionDetails();
    }, [])



    const handleAnswerChange = (e, id) => {
        const newQuestion = questions.map((qn) => {
            if (qn.id === id) {
                
                return {...qn, answer: e.target.value}
            } else {
                return qn;
            }
        });
        setQuestions(newQuestion);

        // const response = await axios.get(`${BaseURL}/api/v1/assessment/${localStorage?.getItem("userid")}/${detailedCase?.caseId}/interactions-list`)        
    }
    const getInteractionDetails = async () => {
        try {
        const response = await axios.get(`${BaseURL}/api/v1/assessment/${localStorage?.getItem("userid")}/${projectId}/interaction-by-id`);
        console.log("response in interactions details", response);
        } catch (error) {
            console.log(error);
        }
    }

    


    return (
        <>
         <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
                <Box>
                    <Typography sx={{ fontFamily: "Poppins", fontWeight: "400", fontSize: "1rem", lineHeight: "1.5px", marginLeft: "1.5rem", marginTop: "0.5rem", cursor: "pointer",  '&:hover': {textDecoration: 'underline',}, }} onClick={handleShowInteractionListing}>Interactions {">"} {interactionId}</Typography> 
                    <Typography sx={{ fontFamily: "Poppins", fontWeight: "400", fontSize: "0.7rem", marginLeft: "1.5rem", marginTop: "0.5rem" }}>Project {">"} Proj0003 {" "} Auto-generation of Health Records</Typography>
                </Box>
                <Box sx={{paddingRight: "5%"}}>
                    <Button sx={styles.buttonStyle}>Send Reminder</Button>
                </Box>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "10px", padding: "10px", maxHeight: "calc(100vh - 300px)", overflowY: "auto" }}>
                {questions.map((qn, index) => (
                    <Box sx={{ display: "flex", flexDirection: "column", boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px", marginBottom: "10px", padding: "10px", borderRadius: "5px" }} key={qn?.id}>
                        <Box width={"97%"}>{qn?.question}</Box>
                        <Box width={"97%"}>
                            <MultiLineTextField value={qn?.answer} onChange={(e) => handleAnswerChange(e, qn?.id)} width="10rem" />
                        </Box>
                    </Box>
                ))}
            </Box>   
        </>
    )
}

export default CaseInteractionDetails;