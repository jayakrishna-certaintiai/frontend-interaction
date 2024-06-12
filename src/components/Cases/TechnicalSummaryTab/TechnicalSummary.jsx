import { Box, Paper } from '@mui/material';
import React, { useState } from 'react'
import TechnicalSummaryListing from './TechnicalSummaryListing';
import TechnicalSummaryDetail from './TechnicalSummaryDetail';

const TechnicalSummary = () => {
  const [showSummaryListingTab, setShowSummaryListingPage] = useState(true);
  const [projectId, setProjectId] = useState("");

  const handleShowSummaryListing = () => {

    setShowSummaryListingPage(!showSummaryListingTab);
  }

  const getProjectId = (id = null) => {
    setProjectId(id);
  }

  return (
    <>
      <Box>
        {showSummaryListingTab ? <TechnicalSummaryListing handleShowSummaryListing={handleShowSummaryListing} getProjectId={getProjectId} /> : <TechnicalSummaryDetail handleShowSummaryListing={handleShowSummaryListing} projectId={projectId} />}
      </Box>
    </>
  )
}

export default TechnicalSummary