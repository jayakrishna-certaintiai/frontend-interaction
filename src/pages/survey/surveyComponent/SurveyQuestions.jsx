import React, { useState } from 'react';
import { Grid, Paper, Typography, TextField, Button, Box, Divider } from '@mui/material';

const questions = [
    "Question 1",
    "Question 2",
    "Question 3",
    "Please provide an ohe primary user, ohe p primary user, primary user, ohe primary user, overalhe  primary user, ohe primary user, overalhe  primary user, ohe primary user, overalhe  primary us primary user, ohe primary user, overalhe  primary us primary user, ohe primary user, overalhe  primary user, ohe primary user, overalhe er, ohe primary user, overalhe er, ohe primary user, overalhe  ohe primary user, overalhe rimary user, overalhe phe primary user, overallrimary user, overallhe primary user, overalllhe primary user, overallhe primary user, overallverall goals, etc.",
    // "Question 5",
    // "Question 6",
    // "Question 7",
    // "Question 8",
    // "Question 9",
    // "Question 10",
    // "Question 11",
    // "Question 12",
    // "Question 13",
    // "Question 14",
    // "Question 15",
    // "Question 16",
    // "Question 17",
    // "Question 18",
    // "Question 19",
];

const SurveyQuestions = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState(Array(questions.length).fill(''));

    const handleQuestionClick = (index) => {
        setCurrentQuestion(index);
    };

    const handleAnswerChange = (event) => {
        const newAnswers = [...answers];
        newAnswers[currentQuestion] = event.target.value;
        setAnswers(newAnswers);
    };

    const handleSaveAnswer = () => {
        // Save answer to backend or do something with it
        console.log(`Saved answer for question ${currentQuestion + 1}: ${answers[currentQuestion]}`);
    };

    const handleSubmit = () => {
        // Submit all answers to backend or do something with them
        console.log('Submitted all answers:', answers);
    };

    return (
        <Grid container spacing={2} >
            {/* Left Panel */}
            <Grid item xs={3}>
                <Paper>
                    <Typography variant="h6" align="center" gutterBottom>Questions</Typography>
                    <div style={{ maxHeight: '60vh', overflowY: 'auto' }}>
                        {questions.map((question, index) => (
                            <Typography
                                key={index}
                                variant="body1"
                                style={{ cursor: 'pointer', padding: '8px', backgroundColor: index === currentQuestion ? '#29B1A880' : 'inherit', alignItems: 'center' }}
                                onClick={() => handleQuestionClick(index)}
                            >
                                {`Q${index + 1}`}
                            </Typography>
                        ))}
                    </div>
                </Paper>
            </Grid>

            {/* Right Panel */}
            <Grid item xs={8.5} paddingBottom={'5rem'}>
                <Paper>
                    <Typography variant="h6" align="center" gutterBottom>{questions[currentQuestion]}</Typography>

                    <Box style={{ border: "solid #29B1A880 5px" }}>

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

                        <TextField
                            fullWidth
                            multiline
                            rows={4}
                            variant="outlined"
                            value={answers[currentQuestion]}
                            onChange={handleAnswerChange}
                            label="Type your answers here"
                            // style={{ margin: '16px' }}
                            style={{ border: "solid #29B1A880 5px" }}
                        />
                    </Box>
                    <Button variant="contained" color="primary" onClick={handleSaveAnswer} style={{ margin: '16px', backgroundColor: '#29B1A8' }}>
                        Save
                    </Button>
                    <Button variant="contained" color="primary" onClick={handleSubmit} style={{ margin: '16px', backgroundColor: '#29B1A8' }}>
                        Submit
                    </Button>
                </Paper>
            </Grid>
        </Grid>
    );
};

export default SurveyQuestions;
