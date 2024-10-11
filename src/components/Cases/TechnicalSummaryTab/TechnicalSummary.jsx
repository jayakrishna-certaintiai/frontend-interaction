import { Box, Paper } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react'
import TechnicalSummaryListing from './TechnicalSummaryListing';
import TechnicalSummaryDetail from './TechnicalSummaryDetail';
import { areFiltersApplied } from "../../../utils/helper/AreFiltersApplied";
import toast, { Toaster } from "react-hot-toast";
import { CaseContext } from '../../../context/CaseContext';

const TechnicalSummary = ({ usedfor, caseId, projectId, onApplyFilters }) => {
  const [showSummaryListingTab, setShowSummaryListingPage] = useState(true);
  const [TechnicalSummaryId, setTechnicalSummaryId] = useState("");
  const { caseFilterState, setCaseFilterState, triggerCaseClearFilters,
    setIsCaseFilterApplied } = useContext(CaseContext);
  const [page, setPage] = React.useState(0);
  const [filterClicked, setFilterClicked] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);


  const handleShowSummaryListing = () => {

    setShowSummaryListingPage(!showSummaryListingTab);
  }

  const getTechnicalSummaryId = (id = null) => {
    setTechnicalSummaryId(id);
  }

  useEffect(() => {
    setShowSummaryListingPage(true);
  }, [caseId, projectId]);


  const applyFiltersAndFetch = (filters) => {
    if (areFiltersApplied(appliedFilters)) {
      // fetchProjects(filters);
    } else {
      toast.error("Please select at least one filter.");
    }
  };

  const appliedFilters = {
    company: caseFilterState.company,
  };

  return (
    <>
      <Box>
        {showSummaryListingTab ? <TechnicalSummaryListing handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId}
          usedfor={usedfor}
          caseId={caseId}
          projectId={projectId}
          onApplyFilters={applyFiltersAndFetch}
          appliedFilters={appliedFilters}

        /> : <TechnicalSummaryDetail handleShowSummaryListing={handleShowSummaryListing} TechnicalSummaryId={TechnicalSummaryId} usedfor={usedfor} caseId={caseId} projectId={projectId} />}
      </Box>
    </>
  )
}

export default TechnicalSummary