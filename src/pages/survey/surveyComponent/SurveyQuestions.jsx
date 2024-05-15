import React, { useState, useRef, useEffect } from 'react';
import { Grid, Paper, Typography, Button, Box, TextField, Tooltip } from '@mui/material';
import TextareaAutosize from 'react-textarea-autosize';

const questions = [
    "Question 1",
    "Question 2",
    "Question 3",
    "Please provide an overview of the primary user, overall goals, etc.",
    // "Question 1",
    // "Question 2",
    // "Question 3",
    // "Question 1",
    // "Question 2",
    // "Question 3",
    // "Question 1",
    // "Question 2",
    // "Question 3",
    // "Question 1",
    // "Question 2",
    // "Question 3",
];

const SurveyQuestions = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState(Array(questions.length).fill(''));
    const rightPanelRef = useRef(null);
    const [maxWidth, setMaxWidth] = useState('100%');

    useEffect(() => {
        if (rightPanelRef.current) {
            setMaxWidth(`${rightPanelRef.current.clientWidth}px`);
        }
    }, [rightPanelRef.current]);

    const handleQuestionClick = (index) => {
        setCurrentQuestion(index);
    };

    const handleAnswerChange = (event) => {
        const newAnswers = [...answers];
        newAnswers[currentQuestion] = event.target.value;
        setAnswers(newAnswers);
    };

    const handleSaveAnswer = () => {
        console.log(`Saved answer for question ${currentQuestion + 1}: ${answers[currentQuestion]}`);
    };

    const handleSubmit = () => {
        console.log('Submitted all answers:', answers);
    };

    return (
        <Grid container spacing={2}>
            {/* Left Panel */}
            <Grid item xs={3}>
                <Paper>
                    <Typography variant="h6" align="center" gutterBottom>Questions</Typography>
                    <Box sx={{ maxHeight: '65vh', overflowY: 'auto',alignItems: "center", }}>
                        {questions.map((question, index) => (
                            // <Tooltip key={index} title={question}>
                                <Typography
                                    key={question}
                                    variant="body1"
                                    sx={{
                                        cursor: "pointer",
                                        padding: "8px",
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
                            // </Tooltip>
                        ))}
                    </Box>
                </Paper>
            </Grid>

            {/* Right Panel */}
            <Grid item xs={8.5} paddingBottom={'5rem'}>
                <Paper ref={rightPanelRef}>
                    <Typography variant="h6" align="center" gutterBottom>{questions[currentQuestion]}</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: "solid #29B1A880 5px", paddingBottom: '1rem', paddingTop: '1rem' }}>
                        <Box sx={{ flex: 1, textAlign: 'center' }}>
                            <Typography variant="body1">Expected response to Eliminate Uncertainty</Typography>
                        </Box>
                        <div style={{ width: 1, backgroundColor: '#29B1A8', height: 50 }} />
                        <Box sx={{ flex: 1, textAlign: 'center' }}>
                            <Typography variant="body1">
                                The activity must be intended to discover information that would eliminate uncertainty concerning:
                            </Typography>
                            <Typography variant='body1'>
                                The Capability | Method | Design for developing or | improving product / process
                            </Typography>
                        </Box>
                    </Box>

                    {/* <TextField
                        fullWidth
                        multiline
                        rows={4}
                        variant="outlined"
                        value={answers[currentQuestion]}
                        // onChange={handleAnswerChange}
                        label="Type your answers here"
                    // style={{ margin: '16px' }}
                    // style={{ border: "solid #29B1A880 5px" }}
                    /> */}
                    <Box >
                        <TextareaAutosize
                            minRows={4}
                            style={{ width: '100%', maxWidth: maxWidth, minWidth: maxWidth, border: "solid #29B1A880 5px", padding: '8px' }}
                            value={answers[currentQuestion]}
                            onChange={handleAnswerChange}
                            placeholder="Type your answers here..."
                        />
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, marginTop: 2, paddingBottom: '0.7rem' }}>
                        <Button variant="contained" color="primary" onClick={handleSaveAnswer} style={{ backgroundColor: '#29B1A8' }}>
                            Save
                        </Button>
                        <Button variant="contained" color="primary" onClick={handleSubmit} style={{ backgroundColor: '#29B1A8' }}>
                            Submit
                        </Button>
                    </Box>
                </Paper>
            </Grid>
        </Grid>
    );
};

export default SurveyQuestions;
