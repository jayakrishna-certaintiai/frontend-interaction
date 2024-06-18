import React, { useState } from 'react'
import CaseInteractionListing from "./CaseInteractionListing"
import CaseInteractionDetails from './CaseInteractionDetails';

const Interaction = ({ usedfor, caseId, projectId }) => {
    const [showIntercationListing, setShowInteractionListingPage] = useState(true);
    const [interactionId, setInteractionId] = useState();

    const handleShowInteractionListing = () => {
        setShowInteractionListingPage(!showIntercationListing);
    }

    const handleInteractionId = (id = null) => {
        setInteractionId(id);
    }

    
    return (
        <>
            {showIntercationListing ? <CaseInteractionListing handleShowInteractionListing={handleShowInteractionListing} handleInteractionId={handleInteractionId} usedfor={usedfor} caseId={caseId} projectId={projectId}/> : <CaseInteractionDetails handleShowInteractionListing={handleShowInteractionListing} interactionId={interactionId} />}
        </>
    )
}

export default Interaction;