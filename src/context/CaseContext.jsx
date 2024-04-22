import React from 'react';
import { BaseURL } from "../constants/Baseurl";


const CaseContext = React.createContext();

const CaseContextProvider = ({ children }) => {
    const [ caseData, setCaseData ] = React.useState([]);
    return <CaseContext.Provider>{children}</CaseContext.Provider>
}

export { CaseContext, CaseContextProvider };
