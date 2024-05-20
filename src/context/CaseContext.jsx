import React, { useEffect } from 'react';
import { BaseURL } from "../constants/Baseurl";
import axios from 'axios';
import FormatDatetime from '../utils/helper/FormatDatetime';


export const CaseContext = React.createContext();

export const CaseContextProvider = ({ children }) => {
    const [ caseData, setCaseData ] = React.useState([]);
    const [ selectedCase, setSelectedCase ] = React.useState(null);
    const [ detailedCase, setDetailedCase ] = React.useState(null);
    const [ reqCaseId, setReqCaseId ] = React.useState(null);



    const getCaseById = async (id) => {
        try {
            const response1 = await axios.get(`${BaseURL}/api/v1/case/${localStorage.getItem(
                "userid"
            )}/${id}/casedetails`);
            console.log("Response :", response1?.data?.data?.casedetails);
            const singleCase = response1?.data?.data?.casedetails;
            setDetailedCase(singleCase);
            console.log("singleCase :", singleCase);
        } catch (error) {
            console.error("Error fetching case by ID:", error);
        }
    };



    useEffect(() => {
        console.log("detailed Case :", detailedCase);
    }, [ detailedCase ])

    useEffect(() => {
        getCaseById(selectedCase?.caseId)
        console.log(selectedCase);
        console.log(selectedCase?.caseId);
    }, [ selectedCase ]);

    const getAllCases = async () => {
        const response = await axios.get(`${BaseURL}/api/v1/case/${localStorage.getItem(
            "userid"
        )}/cases`)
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
            caseOwnerName: elemnt?.caseOwnerName,
            email: elemnt.primaryContactEmail,
            caseTypeDescription: elemnt.caseTypeDescription,
            createdOn: FormatDatetime(elemnt?.createdOn).split("T")[ 0 ].split(' ')[ 0 ],
        }))
        setCaseData(caseList);
        return caseList;
    };

    const getCaseOnLanding = () => {
        const queryParams = new URLSearchParams(window.location.search);
        const value = queryParams.get('caseId');
        setReqCaseId(value);
        getCaseById(value);
        console.log("caseData :", caseData)
        // handleSelectedCase(caseData.filter((el) => {
        //     el?.caseId === value;
        // }))
    }
    useEffect(() => {
        getCaseOnLanding();
    }, [ caseData ])

    const handleSelectedCase = (c) => {
        setSelectedCase(c);
    }

    return (
        <CaseContext.Provider
            value={{
                getAllCases,
                caseData,
                selectedCase,
                handleSelectedCase,
                getCaseById,
                detailedCase
            }}
        >{children}
        </CaseContext.Provider>)
}

