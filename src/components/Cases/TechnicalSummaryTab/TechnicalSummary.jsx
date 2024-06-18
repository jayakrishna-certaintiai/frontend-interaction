import { Box, Paper } from '@mui/material';
import React, { useState } from 'react'
import TechnicalSummaryListing from './TechnicalSummaryListing';
import TechnicalSummaryDetail from './TechnicalSummaryDetail';

const TechnicalSummary = () => {
  const [showSummaryListingTab, setShowSummaryListingPage] = useState(true);
  const [TechnicalSummaryId, setTechnicalSummaryId] = useState("");

  const handleShowSummaryListing = () => {

    setShowSummaryListingPage(!showSummaryListingTab);
  }

  const getTechnicalSummaryId = (id = null) => {
    setTechnicalSummaryId(id);
  }

  return (
    <>
      <Box>
        {showSummaryListingTab ? <TechnicalSummaryListing handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId} /> : <TechnicalSummaryDetail handleShowSummaryListing={handleShowSummaryListing} TechnicalSummaryId={TechnicalSummaryId} />}
      </Box>
    </>
  )
}

export default TechnicalSummary