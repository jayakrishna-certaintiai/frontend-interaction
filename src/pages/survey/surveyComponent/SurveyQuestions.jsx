import React, { useState, useRef, useEffect } from 'react';
import { Grid, Paper, Typography, Button, Box, Modal } from '@mui/material';
import TextareaAutosize from 'react-textarea-autosize';
import toast, { Toaster } from "react-hot-toast";
import axios from 'axios';
import { BaseURL } from '../../../constants/Baseurl';

let questions = [
    { questionId: 11, question: "What is the capital of India?", answer: "New Delhi" },
    { questionId: 22, question: "Who wrote the book '1984'?", answer: "George Orwell" },
    { questionId: 33, question: "What is the chemical symbol for Hydrogen?", answer: "jojo" },
    { questionId: 44, question: "Who painted the Mona Lisa?", answer: "Leonardo da Vinci" },
];

const SurveyQuestions = ({ questinsAswer, verifycode, cipher }) => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const rightPanelRef = useRef(null);
    const [maxWidth, setMaxWidth] = useState('100%');
    const [questionsResponse, setQuestionsResponse] = useState(questinsAswer);
    const [unansweredQuestions, setUnansweredQuestions] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [confirmationPage, setConfirmationPage] = useState(false);
    const [thankYouPage, setThankYouPage] = useState(false);

    useEffect(() => {
        if (rightPanelRef.current) {
            setMaxWidth(`${rightPanelRef.current.clientWidth}px`);
        }
    }, [rightPanelRef.current]);

    const handleQuestionClick = (index) => {
        setCurrentQuestion(index);
    };

    const handleAnswerChange = (event) => {
        const newAnswers = [...questionsResponse];
        newAnswers[currentQuestion].answer = event.target.value;
        setQuestionsResponse(newAnswers);
    };

    const handleSaveAnswer = async () => {
        toast.loading('Saving answer...');
        try {
            const response = await axios.post(
                `${BaseURL}/api/v1/survey/${verifycode}/verifyotp`,
                {
                    cipher: cipher,
                    answer: questionsResponse
                }
            );
            toast.dismiss();
            toast.success(`Answer Saved`);
        } catch (error) {
            toast.dismiss();
            toast.error(error?.response?.data.message || 'Failed to save answer !');
            console.error(error);
        }
        console.log(`Saved answer for question ${currentQuestion + 1}: ${questionsResponse[currentQuestion].answer}, ${questionsResponse[currentQuestion].questionId}`);
    };

    const unanswered = questionsResponse
        .map((q, index) => (q.answer.trim() === "" ? index + 1 : null))
        .filter(q => q !== null);

    const handleSubmit = () => {
        if (unanswered.length > 0) {
            setUnansweredQuestions(unanswered);
            setModalOpen(true);
        } else {
            console.log(questionsResponse);
            setConfirmationPage(true);
        }
    };

    const handleFinalSubmit = async () => {
        try {
            const response = await axios.post(
                `${BaseURL}/api/v1/survey/${verifycode}/verifyotp`,
                {
                    submit: true,
                    cipher: cipher,
                    answer: questionsResponse
                }
            );
            setThankYouPage(true);
        } catch (error) {
            toast.dismiss();
            toast.error(error?.response?.data.message || 'Failed to save answer !');
            console.error(error);
        }
    };

    const handleClose = () => {
        setModalOpen(false);
    };

    const handleEditAnswers = () => {
        setConfirmationPage(false);
    };

    const scrollToBottom = () => {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    };

    if (thankYouPage) {
        return (
            <Box sx={{ textAlign: 'center', mt: 4 }}>
                <Typography variant="h4" gutterBottom>
                    Thank you for taking the survey. Your feedback is important to us!
                </Typography>
                <Typography variant="body1" gutterBottom>
                    Thank you for taking time to complete our survey. Your feedback is incredibly valuable to us and will help us improve our services.
                </Typography>
                <Typography variant="body1" gutterBottom>
                    If you have any additional comments, please feel free to contact us.
                </Typography>
                <Typography variant="body1">
                    We appreciate your participation and look forward to serving you better.
                </Typography>
            </Box>
        );
    }

    if (confirmationPage) {
        return (
            <Box sx={{ textAlign: 'center', mt: 4 }}>
                <Box
                    onClick={scrollToBottom}
                    style={{
                        position: 'fixed',
                        bottom: '6rem',
                        right: '4rem',
                        width: 50,
                        height: 50,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        borderRadius: '50%',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        color: 'white',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s ease'
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#29B1A8'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.5)'}
                >
                    Go to End
                </Box>
                <Typography variant="h4" gutterBottom>Thank you for taking the survey. Your feedback is important to us!</Typography>
                <Typography variant="h6" gutterBottom>Review your responses before submission:</Typography>
                <Box sx={{ textAlign: 'left', m: '0 auto', width: '50%' }}>
                    {questionsResponse.map((question, index) => (
                        <Box key={question.questionId} sx={{ mb: 2 }}>
                            <Typography variant="body1" gutterBottom><strong>Q{index + 1}:</strong> {question.question}</Typography>
                            <Typography variant="body2" gutterBottom><strong>Answer:</strong> {question.answer}</Typography>
                        </Box>
                    ))}
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 2, paddingBottom: '5rem' }}>
                    <Button variant="contained" color="primary" onClick={handleEditAnswers} style={{ backgroundColor: "#29B1A8" }}>Edit Answers</Button>
                    <Button variant="contained" color="primary" onClick={handleFinalSubmit} style={{ backgroundColor: "#29B1A8" }}>Submit Response</Button>
                </Box>
            </Box>
        );
    }

    return (
        <Grid container spacing={2}>
            {/* Left Panel */}
            <Grid item xs={3}>
                <Paper>
                    <Typography variant="h6" align="center" gutterBottom>Survey</Typography>
                    <Box sx={{ maxHeight: '58vh', overflowY: 'auto', alignItems: "center", }}>
                        {questionsResponse.map((question, index) => (
                            <Typography
                                key={question?.questionId}
                                variant="body1"
                                sx={{
                                    cursor: "pointer",
                                    padding: "0.7rem",
                                    backgroundColor: index === currentQuestion ? "#29B1A880" : "inherit",
                                    alignItems: "center",
                                    fontSize: 24,
                                    display: 'flex',
                                    color: '#35948e',
                                    fontWeight: "bold",
                                    '&:hover': {
                                        backgroundColor: '#cef5f2',
                                    },
                                }}
                                onClick={() => handleQuestionClick(index)}
                            >
                                {`Q${index + 1}`}
                            </Typography>
                        ))}
                    </Box>
                </Paper>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, marginTop: 2, paddingBottom: '0.7rem' }}>
                    <Button variant="contained" color="primary" onClick={handleSubmit} style={{ backgroundColor: unanswered.length > 0 ? '#9e9e9e' : '#29B1A8' }}>
                        Submit
                    </Button>
                </Box>
            </Grid>

            {/* Right Panel */}
            <Grid item xs={8.5} paddingBottom={'5rem'}>
                <Paper ref={rightPanelRef}>
                    <Typography
                        variant='h6'
                        gutterBottom
                        sx={{ fontSize: 20, padding: '0.5rem' }}
                    >
                        {questionsResponse[currentQuestion]?.question}
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: "solid #29B1A880 5px", paddingBottom: '0.2rem', paddingTop: '0.2rem' }}>
                        <Box sx={{ flex: 1, textAlign: 'center', maxWidth: '30%' }}>
                            <Typography variant="body1"
                                sx={{ fontSize: 16, fontWeight: 'bold', color: '#40404099' }}
                            >
                                Expected response to Eliminate Uncertainty
                            </Typography>
                        </Box>
                        <div style={{ width: 1, backgroundColor: '#29B1A8', height: 70 }} />
                        <Box sx={{ flex: 1, textAlign: 'center' }}>
                            <Typography variant="body1" sx={{ fontSize: 13, color: '#40404099' }}>
                                The activity must be intended to discover information that would eliminate uncertainty concerning:
                            </Typography>
                            <Typography variant='body1' sx={{ fontSize: 14, color: '#29B1A8' }}>
                                The Capability | Method | Design for developing or | improving product / process
                            </Typography>
                            <Typography variant="body1" sx={{ fontSize: 10, style: 'italic', color: '#40404099', textAlign: 'end', paddingTop: '0.2rem', paddingRight: '0.2rem' }}>
                                *Please ensure that your proposed activity aligns with this criterion.
                            </Typography>
                        </Box>
                    </Box>
                    <Box >
                        <TextareaAutosize
                            minRows={4}
                            style={{ width: '100%', maxWidth: maxWidth, minWidth: maxWidth, border: "solid #29B1A880 5px", padding: '8px' }}
                            value={questionsResponse[currentQuestion]?.answer}
                            onChange={handleAnswerChange}
                            placeholder="Type your answers here..."
                        />
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, marginTop: 2, paddingBottom: '0.7rem' }}>
                        <Button variant="contained" color="primary" onClick={handleSaveAnswer} style={{ backgroundColor: questionsResponse[currentQuestion]?.answer.trim() === "" ? '#9e9e9e' : '#29B1A8' }}>
                            Save
                        </Button>
                    </Box>
                </Paper>
            </Grid>

            {/* Modal for unanswered questions */}
            <Modal open={modalOpen} onClose={handleClose}>
                <Box sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 400,
                    bgcolor: 'background.paper',
                    border: '2px solid #29B1A880',
                    boxShadow: 24,
                    p: 4,
                    borderRadius: '10px'
                }}>
                    <Typography variant="h6" component="h2">
                        Unanswered Questions
                    </Typography>
                    <Typography sx={{ mt: 2 }}>
                        Please answer the following questions:
                    </Typography>
                    <ul>
                        {unansweredQuestions.map((q, index) => (
                            <li key={index}>Q{q}</li>
                        ))}
                    </ul>
                    <Box sx={{ display: 'flex', justifyContent: 'center', }}>
                        <Button onClick={handleClose} variant="contained" color="primary" style={{ backgroundColor: '#29B1A8' }}>
                            Close
                        </Button>
                    </Box>
                </Box>
            </Modal>
            <Toaster />
        </Grid>
    );
};

export default SurveyQuestions;
