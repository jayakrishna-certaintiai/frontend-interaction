import React from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

const styles = {
    container: {
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    summaryBox: {
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '16px',
    },
    infoCard: {
        padding: '16px',
        borderRadius: '8px',
        backgroundColor: '#f5f5f5',
        flex: '1 1 200px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
    },
    scoreCard: {
        backgroundColor: '#FD5707',
        color: 'white',
    },
    stageCard: {
        backgroundColor: '#00A398',
        color: 'white',
    },
    assessmentCard: {
        backgroundColor: '#404040',
        color: 'white',
    },
    value: {
        fontSize: '24px',
        fontWeight: 'bold',
        marginTop: '8px',
    },
    tableContainer: {
        marginTop: '16px',
    },
    tableHeaderCell: {
        fontWeight: 'bold',
        backgroundColor: '#f5f5f5',
    },
    questionCell: {
        maxWidth: '300px',
        wordBreak: 'break-word',
    },
    answerCell: {
        fontWeight: 'bold',
        color: (answer) => {
            if (answer === 'Yes') return '#00A398';
            if (answer === 'No') return '#FD5707';
            return '#404040';
        },
    },
    weightCell: {
        fontWeight: 'bold',
        color: (weight) => (weight >= 0 ? '#00A398' : '#FD5707'),
    },
};

const RnDAssessmentDisplay = ({ data }) => {
    // Parse the data if it's a string
    let assessmentData;
    try {
        assessmentData = typeof data === 'string' ? JSON.parse(data) : data;
    } catch (error) {
        console.error("Error parsing assessment data:", error);
        return (
            <Box sx={{ padding: '16px', textAlign: 'center' }}>
                <Typography variant="body1" color="error">
                    Error parsing assessment data. Please try again.
                </Typography>
            </Box>
        );
    }

    // Check if all required fields are present
    if (!assessmentData || 
        !assessmentData.stage || 
        !assessmentData.rnd_score || 
        !assessmentData.stage_data || 
        !assessmentData.all_answers || 
        !assessmentData.all_weights || 
        !assessmentData.all_questions) {
        console.error("Missing required fields in assessment data:", assessmentData);
        return (
            <Box sx={{ padding: '16px', textAlign: 'center' }}>
                <Typography variant="body1" color="error">
                    Incomplete assessment data. Some information may be missing.
                </Typography>
                <pre style={{ textAlign: 'left', overflow: 'auto', maxHeight: '300px' }}>
                    {JSON.stringify(assessmentData, null, 2)}
                </pre>
            </Box>
        );
    }

    // Extract the required information
    const { 
        stage, 
        rnd_score, 
        multiplier, 
        stage_data, 
        all_answers, 
        all_weights, 
        all_questions 
    } = assessmentData;

    // Create an array of assessment items for the table
    const assessmentItems = Object.keys(all_questions || {}).map(key => ({
        type: key,
        question: all_questions[key] || '',
        answer: (all_answers && all_answers[key]) || '',
        weight: (all_weights && all_weights[key]) || 0
    }));

    return (
        <Box sx={styles.container}>
            <Box sx={styles.summaryBox}>
                <Paper sx={{...styles.infoCard, ...styles.scoreCard}}>
                    <Typography variant="subtitle1">QRE Potential</Typography>
                    <Typography sx={styles.value}>{rnd_score}%</Typography>
                </Paper>
                <Paper sx={{...styles.infoCard, ...styles.stageCard}}>
                    <Typography variant="subtitle1">Project Stage</Typography>
                    <Typography sx={styles.value}>{stage}</Typography>
                </Paper>
                <Paper sx={{...styles.infoCard, ...styles.assessmentCard}}>
                    <Typography variant="subtitle1">Assessment Type</Typography>
                    <Typography sx={styles.value}>{stage_data}</Typography>
                </Paper>
            </Box>

            <TableContainer component={Paper} sx={styles.tableContainer}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={styles.tableHeaderCell}>Assessment Type</TableCell>
                            <TableCell sx={styles.tableHeaderCell}>Question</TableCell>
                            <TableCell sx={styles.tableHeaderCell}>Answer</TableCell>
                            <TableCell sx={styles.tableHeaderCell}>Weightage</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {assessmentItems.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell>{item.type}</TableCell>
                                <TableCell sx={styles.questionCell}>{item.question}</TableCell>
                                <TableCell sx={{...styles.answerCell, color: styles.answerCell(item.answer)}}>{item.answer}</TableCell>
                                <TableCell sx={{...styles.weightCell, color: styles.weightCell(item.weight)}}>{item.weight}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default RnDAssessmentDisplay;
