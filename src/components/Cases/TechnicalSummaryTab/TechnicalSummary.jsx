import { Box, Paper } from '@mui/material';
import React, { useState } from 'react'
import TechnicalSummaryListing from './TechnicalSummaryListing';
import TechnicalSummaryDetail from './TechnicalSummaryDetail';

const TechnicalSummary = () => {
  const [showSummaryListingTab, setShowSummaryListingPage] = useState(true);
  const [technicalSummaryId, setTechnicalSummaryId] = useState("");
  const [selectedSummaryId, setSelectedSummaryId] = React.useState(null);

  const handleShowSummaryListing = () => {

    setShowSummaryListingPage(!showSummaryListingTab);
  }

  const getTechnicalSummaryId = (id) => {
    setTechnicalSummaryId(id);
  }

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
          {showSummaryListingTab ?
            <TechnicalSummaryListing handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId} /> :
            <TechnicalSummaryDetail handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId} />}
        </Box>
      </Paper>
    </>
  )
}

export default TechnicalSummary