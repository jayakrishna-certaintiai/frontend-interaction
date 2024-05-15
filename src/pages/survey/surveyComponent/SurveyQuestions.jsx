import React, { useState, useRef, useEffect } from 'react';
import { Grid, Paper, Typography, Button, Box, TextField, Tooltip } from '@mui/material';
import TextareaAutosize from 'react-textarea-autosize';

// const questions = [
//     "Question 1",
//     "Question 2",
//     "Question 3",
//     "Please provide an overview of the primary user, overall goals, etc.Please provide an overview of the primary user, overall goals, etcPlease provide an overview of the primary user, overall goals, etc.Please provide an overview of the primary user, overall goals, etcPlease provide an overview of the primary user, overall goals, etc.Please provide an overview of the primary user, overall goals, etcPlease provide an overview of the primary user, overall goals, etc.Please provide an overview of the primary user, overall goals, etcPlease provide an overview of the primary user, overall goals, etc.Please provide an overview of the primary user, overall goals, etcPlease provide an overview of the primary user, overall goals, etc.Please provide an overview of the primary user, overall goals, etc.",
// ];
let questions = [
    { id: 1, question: "What is the capital of India?", answer: "New Delhi" },
    { id: 2, question: "Who wrote the book '1984'?", answer: "George Orwell" },
    { id: 3, question: "What is the chemical symbol for Hydrogen?", answer: "Hello" },
    { id: 4, question: "Who painted the Mona Lisa?", answer: "Leonardo da Vinci" },
    { id: 5, question: "What is the square root of 81?", answer: "9" },
    { id: 6, question: "What is the tallest mountain in the world?", answer: "Mount Everest" },
    { id: 7, question: "Who discovered penicillin?", answer: "Alexander Fleming" },
    { id: 8, question: "What is the distance from Earth to the Sun?", answer: "Approximately 93 million miles" },
    { id: 9, question: "Who is the current president of the United States?", answer: "Sorry, I can't provide real-time information" },
    { id: 10, question: "What is the capital of Australia?", answer: "Canberra" }
];

const SurveyQuestions = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState(Array(questions.length).fill(''));
    const rightPanelRef = useRef(null);
    const [maxWidth, setMaxWidth] = useState('100%');
    // const [questionsResponse, setQuestionsResponse ] = useState(sample_questions);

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
        questions[currentQuestion].answer = event.target.value;
    };

    const handleSaveAnswer = () => {
        console.log(`Saved answer for question ${currentQuestion + 1}: ${answers[currentQuestion]}`);
    };

    const handleSubmit = () => {
        console.log('Submitted all answers:', answers, questions);
    };

    return (
        <Grid container spacing={2}>
            {/* Left Panel */}
            <Grid item xs={3}>
                <Paper>
                    <Typography variant="h6" align="center" gutterBottom>Survey</Typography>
                    <Box sx={{ maxHeight: '58vh', overflowY: 'auto', alignItems: "center", }}>
                        {questions.map((question, index) => (
                            // <Tooltip key={index} title={question}>
                            <Typography
                                key={question?.id}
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
                            // </Tooltip>
                        ))}
                    </Box>
                </Paper>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, marginTop: 2, paddingBottom: '0.7rem' }}>
                    <Button variant="contained" color="primary" onClick={handleSubmit} style={{ backgroundColor: '#29B1A8' }}>
                        Submit
                    </Button>
                </Box>
            </Grid>

            {/* Right Panel */}
            <Grid item xs={8.5} paddingBottom={'5rem'}>
                <Paper ref={rightPanelRef}>
                    <Typography
                        // align="center"
                        variant='h6'
                        gutterBottom
                        sx={{ fontSize: 20, padding: '0.5rem' }}
                    >
                        {questions[currentQuestion]?.question}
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
                            value={questions[currentQuestion].answer || answers[currentQuestion]}
                            onChange={handleAnswerChange}
                            placeholder="Type your answers here..."
                        />
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, marginTop: 2, paddingBottom: '0.7rem' }}>
                        <Button variant="contained" color="primary" onClick={handleSaveAnswer} style={{ backgroundColor: '#29B1A8' }}>
                            Save
                        </Button>
                    </Box>
                </Paper>
            </Grid>
        </Grid>
    );
};

export default SurveyQuestions;
