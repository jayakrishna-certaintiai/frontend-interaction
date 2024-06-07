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
      <Box>
        {showSummaryListingTab ? <TechnicalSummaryListing handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId} /> : <TechnicalSummaryDetail handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId} />}
      </Box>
    </>
  )
}

export default TechnicalSummary