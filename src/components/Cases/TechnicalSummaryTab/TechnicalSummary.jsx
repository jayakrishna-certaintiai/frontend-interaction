import { Box, Paper } from '@mui/material';
import React, { useState } from 'react'
import TechnicalSummaryListing from './TechnicalSummaryListing';
import TechnicalSummaryDetails from './TechnicalSummaryDetails';

const TechnicalSummary = () => {
    const [showSummaryListingTab, setShowSummaryListingPage] = useState(true);
    const [selectedSummaryID, setSelectedSummaryID] = useState("");

    const handleShowSummaryListing = () => {
        setShowSummaryListingPage(!showSummaryListingTab);
    }

    const handleSelectedSummaryID = (id) => {
        selectedSummaryID(id);
    };
  return (
    <>
    <Paper  
    sx={{
            display: "flex",
            width: "98%",
            mx: "auto",
            mt: 2,
            flexDirection: "column",
            borderRadius: "20px",
            mb: 3,
            boxShadow: "0px 3px 6px #0000001F",
          }}>
            <Box>
                {showSummaryListingTab ? <TechnicalSummaryListing handleShowSummaryListing={handleShowSummaryListing} /> : <TechnicalSummaryDetails handleSelectedSummaryID={handleSelectedSummaryID} /> }
            </Box>
          </Paper>
    </>
  )
}

export default TechnicalSummary