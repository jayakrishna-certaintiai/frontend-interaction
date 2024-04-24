import React from 'react';
import { BaseURL } from "../constants/Baseurl";
import axios from 'axios';
import FormatDatetime from '../utils/helper/FormatDatetime';


export const CaseContext = React.createContext();

export const CaseContextProvider = ({ children }) => {
    const [caseData, setCaseData] = React.useState([]);

    const getAllCases = async () => {
        const response = await axios.get(`${BaseURL}/api/v1/case/${localStorage.getItem(
            "userid"
        )}/cases`)
        // console.log("case data :", response.data.data.caseDetails);
        const caseList = response?.data?.data?.caseDetails?.map((elemnt) => ({
            caseCode: elemnt.caseCode,
            caseId: elemnt.caseId,
            status: elemnt.status,
            caseType: elemnt.caseType,
            companyId: elemnt.companyId,
            companyName: elemnt.companyName,
            countryName: elemnt.countryName,
            contactId: elemnt.primaryContactId,
            contactName: elemnt.primaryContactName,
            caseRoleName: elemnt.caseRoleName,
            caseOwnerName: elemnt.caseOwnerName,
            email: elemnt.primaryContactEmail,
            caseTypeDescription: elemnt.caseTypeDescription,
            createdOn: FormatDatetime(elemnt.createdOn).split("T")[0].split(' ')[0],
        }))
        setCaseData(caseList);
    };

    return (
        <CaseContext.Provider
        value={{
            getAllCases,
            caseData
        }}
        >{children}
        </CaseContext.Provider>)
}

