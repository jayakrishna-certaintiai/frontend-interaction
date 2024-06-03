import { Paper } from '@mui/material';
import React, { useState } from 'react'
import TechnicalSummaryDetail from './TechnicalSummaryDetail';

const TechnicalSummary = () => {
    const [showSummaryListingTab, setShowSummaryListingPage] = useState(true);

    const handleShowSummaryListing = () => {
        setShowSummaryListingPage(!showSummaryListingTab);
    }
  return (
    <>
    <Paper  sx={{
            display: "flex",
            width: "98%",
            mx: "auto",
            mt: 2,
            flexDirection: "column",
            borderRadius: "20px",
            mb: 3,
            boxShadow: "0px 3px 6px #0000001F",
      }} />
      <TechnicalSummaryDetail/>
    </>
  )
}

export default TechnicalSummary