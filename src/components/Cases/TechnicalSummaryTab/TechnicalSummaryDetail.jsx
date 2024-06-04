import { Box, Button, CircularProgress, Typography } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react';
import MultiLineTextField from '../../Cases/MultiLineTextField';
import { CaseContext } from '../../../context/CaseContext';
import { BaseURL } from '../../../constants/Baseurl';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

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
};

const TechnicalSummaryDetail = ({ handleShowSurveyDetails, selectedSurveyId, reminderStatusId }) => {
    const [ answers, setAnswers ] = useState([]);
    const { detailedCase } = useContext(CaseContext);
    const [ questionAnswer, setQuestionAnswer ] = useState([]);
    const [ summaryCode, setSummaryCode ] = useState(null);
    const [ loading, setLoading ] = useState(false);

    const handleAnswerChange = (e, index) => {
        const newAnswers = [ ...answers ];
        newAnswers[ index ].ans = e.target.value;
        setAnswers(newAnswers);
    };

    useEffect(() => {
        const getCaseDetailsByCaseAndSurveyId = async () => {
            setLoading(true);
            try {
                const caseId = detailedCase.caseId;
                const surveyId = selectedSurveyId;
                const res = await axios.get(`${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${surveyId}/surveydetails`);
                const surveyDetails = res?.data?.data?.surveyDetails;
                setSummaryCode(surveyDetails?.surveyCode);
                setQuestionAnswer(res?.data?.data?.questionAnswer);
                setAnswers(res?.data?.data?.questionAnswer.map(q => ({ ans: q.answer })));
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        if (detailedCase && selectedSurveyId) {
            getCaseDetailsByCaseAndSurveyId();
        }
    }, [ detailedCase, selectedSurveyId ]);

    const handleSendReminder = async () => {
        toast.loading("Sending reminder...")
        try {
            const res = await axios.post(
                `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${selectedSurveyId}/updatesurvey`,
                {
                    surveyStatusId: reminderStatusId,
                }
            );
            // fetchSurveyList();
            toast.dismiss();
            toast.success("Reminder send successfully")
        } catch (err) {
            toast.dismiss();
            toast.error("Failed to send reminder")
            console.log(err);
        }
    }

    return (
        loading ? (
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "50px",
                    minHeight: "380px",
                }}
            >
                <CircularProgress sx={{ color: "#00A398" }} />
            </div>
        ) : (
            <>
                <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
                    <Box sx={{ margin: "10px 0" }}>
                        <Typography sx={{ fontFamily: "Poppins", fontWeight: "500", fontSize: "1rem", lineHeight: "1.5px", marginLeft: "1.5rem", marginTop: "2.5rem",marginBottom:"2.5rem"}} > <span onClick={handleShowSurveyDetails} style={{ color: "#29B1A8", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.textDecoration = 'underline'} onMouseLeave={(e) => e.target.style.textDecoration = 'none'} > Technical Summary</span>{">"}{summaryCode}</Typography>
                    </Box>
                </Box>
                <Box sx={{ display: "flex", flexDirection: "column", gap: "10px", padding: "10px", maxHeight: "calc(100vh - 300px)", overflowY: "auto" }}>
                    {questionAnswer.map((qn, index) => (
                        <Box sx={{ display: "flex", flexDirection: "row", boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px", marginBottom: "10px", padding: "10px", borderRadius: "5px" }} key={qn.questionId}>
                            <Box width={"50%"} sx={{ margin: "10px" }}>{qn.question}</Box>
                            <Box width={"50%"}>
                                <MultiLineTextField
                                    value={answers[ index ].ans}
                                    onChange={(e) => handleAnswerChange(e, index)}
                                    width="10rem"
                                />
                            </Box>
                        </Box>
                    ))}
                </Box>
                <Toaster />
            </>
        )
    );
};

export default TechnicalSummaryDetail;
