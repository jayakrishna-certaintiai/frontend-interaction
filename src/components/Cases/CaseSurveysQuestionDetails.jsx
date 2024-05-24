import { Box, Button, Typography } from '@mui/material';
import React, { useContext } from 'react';
import MultiLineTextField from './MultiLineTextField';
import { CaseContext } from '../../context/CaseContext';
import { BaseURL } from '../../constants/Baseurl';
import axios from 'axios';

const questions = [
    { qn: "Please provide an overview of the project's purpose with regard to what you were trying to accomplish in terms of features and/or functionalities. Who was the primary user, overall goals, etc." },
    { qn: "How is this project intended to ELIMINATE UNCERTAINTY? (Refer to the diagram to assist you in answering this question.)" },
    { qn: "How is this project TECHNOLOGICAL IN NATURE? (Refer to the diagram to assist you in answering this question.)" },
    { qn: "Please describe the PROCESS OF EXPERIMENTATION implemented throughout this project. - (Refer to the diagram to assist you in answering this question.)" }
];

const answerTemplate = [
    { ans: "" },
    { ans: "" },
    { ans: "" },
    { ans: "" }
];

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

const CaseSurveysQuestionDetails = ({ handleShowSurveyDetails, selectedSurveyId }) => {
    const [ answers, setAnswers ] = React.useState(answerTemplate);
    const { detailedCase } = useContext(CaseContext);
    const [ surveySentTo, setSurveySentTo ] = React.useState(null);
    const [ surveySentOn, setSurveySentOn ] = React.useState(null);
    const [ surveyStatus, setSurveyStatus ] = React.useState(null);
    const [ surveyExpiry, setSurveyExpiry ] = React.useState(null);
    const [ questionAnswer, setQuestionAnswer ] = React.useState([]);
    const [ surveyCode, setSurveyCode ] = React.useState(null);
    const [ projectId, setProjectId ] = React.useState(null);
    const [ projectName, setProjectName ] = React.useState(null);

    const handleAnswerChange = (e, index) => {
        const newAnswers = [ ...answers ]; // Create a copy of answers array
        newAnswers[ index ].ans = e.target.value;
        setAnswers(newAnswers);
    };

    console.log("selected Case", detailedCase);

    const getCaseDetailsByCaseAndSurveyId = async () => {
        const caseId = detailedCase.caseId;
        const surveyId = selectedSurveyId;
        const res = await axios.get(`${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${surveyId}/${caseId}/surveydetails`);
        console.log("caseDetails response :", res?.data?.data);
        console.log("caseDetails response :", res?.data?.data?.surveyDetails);
        setSurveySentTo(res?.data?.data?.surveyDetails?.sentTo);
        setSurveySentOn(res?.data?.data?.surveyDetails?.sendOn);
        setSurveyStatus(res?.data?.data?.surveyDetails?.status);
        setSurveyExpiry(res?.data?.data?.surveyDetails?.ExpiryDate);
        setSurveyCode(res?.data?.data?.surveyDetails?.surveyCode);
        setProjectId(res?.data?.data?.surveyDetails?.projectIdentifier);
        setProjectName(res?.data?.data?.surveyDetails?.projectName);
        setQuestionAnswer(res?.data?.data?.questionAnswer);
    }

    // const res = await axios.post(
    //     `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/mail`,
    //     {
    //         toMail: recieversEmail,
    //         subject: subject,
    //         message: description,
    //         ccMails: cc,
    //     }
    // );



    React.useEffect(() => {
        getCaseDetailsByCaseAndSurveyId();
    }, [])

    return (
        <>
            <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
                <Box sx={{ margin: "10px 0" }}>
                    <Typography sx={{ fontFamily: "Poppins", fontWeight: "500", fontSize: "1rem", lineHeight: "1.5px", marginLeft: "1.5rem", marginTop: "0.5rem", cursor: "pointer", color: "#29B1A8", '&:hover': { textDecoration: "underline" } }} onClick={handleShowSurveyDetails}>Surveys{">"}{surveyCode}</Typography>
                    <Typography sx={{ fontFamily: "Poppins", fontWeight: "500", fontSize: "0.7rem", marginLeft: "1.5rem", marginTop: "0.5rem" }} onClick={handleShowSurveyDetails}>Project {">"} {projectId} {" "} - {projectName}</Typography>
                </Box>
                <Box>
                    <Button sx={styles.buttonStyle}>Send Reminder</Button>
                </Box>

            </Box>
            <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", padding: "0 25px" }}>
                    <Typography sx={{ fontSize: "12px", color: "black", fontWeight: "500" }}>Survey sent to - <span style={{ color: "#29B1A8" }}> {`${surveySentTo}`} </span></Typography>
                    <Typography sx={{ fontSize: "12px", color: "black", fontWeight: "500" }}>Survey Status - <span style={{ color: "#29B1A8" }}>{`${surveyStatus}`}</span></Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", padding: "0 25px" }}>
                    <Typography sx={{ fontSize: "12px", color: "black", fontWeight: "500" }}>Survey sent on - <span style={{ color: "#29B1A8" }}>{`${surveySentOn}`}</span></Typography>
                    <Typography sx={{ fontSize: "12px", color: "black", fontWeight: "500" }}>Survey Expiry Date - <span style={{ color: "#29B1A8" }}>{`${surveyExpiry}`} </span></Typography>
                </Box>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "10px", padding: "10px", maxHeight: "calc(100vh - 300px)", overflowY: "auto" }}>
                {questionAnswer.map((qn, index) => (
                    <Box sx={{ display: "flex", flexDirection: "row", boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px", marginBottom: "10px", padding: "10px", borderRadius: "5px" }} key={qn.questionId}>
                        <Box width={"50%"} sx={{ margin: "10px " }}>{qn.question}</Box>
                        <Box width={"50%"}>

                            <MultiLineTextField value={qn.answer} width="10rem" />
                        </Box>
                    </Box>
                ))}
            </Box>
        </>
    );
};

export default CaseSurveysQuestionDetails;
