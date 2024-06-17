import React, { useState } from 'react'
import CaseInteractionListing from "./CaseInteractionListing"
import CaseInteractionDetails from './CaseInteractionDetails';

const Interaction = () => {
    const [showIntercationListing, setShowInteractionListingPage] = useState(true);
    const [projectId, setProjectId] = useState("");

    const handleShowInteractionListing = () => {
        setShowInteractionListingPage(!showIntercationListing);
    }

    const handleProjectId = (id = null) => {
        setProjectId(id);
    }

    
    return (
        <>
            {showIntercationListing ? <CaseInteractionListing handleShowInteractionListing={handleShowInteractionListing} handleProjectId={handleProjectId} /> : <CaseInteractionDetails handleShowInteractionListing={handleShowInteractionListing} projectId={projectId} />}
        </>
    )
}

export default Interaction;