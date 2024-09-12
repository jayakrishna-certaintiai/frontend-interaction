import {
    Box,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { BaseURL } from "../../constants/Baseurl";
import ActionButton from "../FilterComponents/ActionButton";
import CompanySelector from "../FilterComponents/CompanySelector";
import { CaseContext } from "../../context/CaseContext";
import { Authorization_header } from "../../utils/helper/Constant";
import CountrySelect from "../Contacts/ContactModalDropdowns/CountrySelect";
// import CaseOwnerSelecter from "./CaseOwnerSelector";

const locations = ["Canada", "USA", "United Kingdom"];
const CaseFilter = ({ clientData, getCaseSortParams, CaseSort }) => {
    const {
        caseFilterState,
        setCaseFilterState,
        clearCaseFilterTrigger,
    } = useContext(CaseContext);
    const [company, setCompany] = useState(caseFilterState.company);
    const [countryName, setBillingCountry] = useState(caseFilterState.countryName);
    const [billingCountryList, setBillingCountryList] = useState([]);
    const [caseOwnerList, setCaseOwnerList] = useState([]);
    const [sortField, setSortField] = useState(caseFilterState.sortField);
    const [sortOrder, setSortOrder] = useState(caseFilterState.sortOrder);
    const [isExpanded, setIsExpanded] = useState(false);
    const [hasFetchedData, setHasFetchedData] = useState(false);
    useEffect(() => {
        setCaseFilterState({
            ...caseFilterState,
            companyId: [
                clientData?.find((client) => client?.companyName === company)
                    ?.companyId,
            ],
            company: company,
        });
    }, [company]);

    useEffect(() => {
        setCaseFilterState({
            ...caseFilterState,
            sortField: sortField,
        })
    }, [sortField])

    useEffect(() => {
        setCaseFilterState({
            ...caseFilterState,
            sortOrder: sortOrder,
        })
    }, [sortOrder])

    useEffect(() => {
        setCaseFilterState({
            ...caseFilterState,
            countryName,
            countryId: [
                billingCountryList?.find((proj) => proj?.countryName2 === countryName)?.countryId,
            ],
            company: company,
        });
    }, [countryName]);

    useEffect(() => {
        setCaseFilterState({ sortField: sortField, sortOrder: sortOrder });
    }, [sortField, sortOrder]);

    // const fetchBillingCountryList = async () => {
    //     if (clearCaseFilterTrigger) return;

    //     let url;
    //     if (caseFilterState.companyId) {
    //         url = `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/get-companys-billing-country?companyIds=${JSON.stringify(
    //             caseFilterState.companyId
    //         )}`;
    //     } else {
    //         url = `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/get-companys-billing-country`;
    //     }

    //     try {
    //         const response = await axios.get(url, Authorization_header());
    //         setBillingCountryList(response?.data?.data);
    //     } catch (error) {
    //         console.error(error);
    //     }
    // };

    // useEffect(() => {
    //     if (!clearCaseFilterTrigger) {
    //         fetchBillingCountryList();
    //     }
    // }, [caseFilterState.companyId, clearCaseFilterTrigger]);

    const fetchData = async () => {
        try {
            if (caseFilterState?.companyId) {
                const response3 = await axios.get(
                    `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/get-companys-billing-country`, Authorization_header()
                );
                setBillingCountryList(response3.data.data);
                setHasFetchedData(true);
            } else {
                console.error("companyId not available in data object");
            }
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchData();
    }, [caseFilterState?.companyId]);

    useEffect(() => {
        if (clearCaseFilterTrigger) {
            setCompany("");
            setBillingCountry("");
            setCaseFilterState({
                ...caseFilterState,
                companyId: [],
                company: "",
                countryName: "",
                sortField: "",
                sortOrder: "",
            });
        }
    }, [clearCaseFilterTrigger]);
    const handleAccordionChange = (event, isExpanded) => {
        setIsExpanded(isExpanded);
        if (isExpanded && !hasFetchedData) {
            fetchData();
        }
    };

    return (
        <Box>
            <CompanySelector
                clients={clientData}
                company={company}
                setCompany={setCompany}
            />
            <CountrySelect
                countryName={countryName}
                billingCountryList={billingCountryList}
                setBillingCountry={setBillingCountry}
            />
            <Accordion
                sx={{ maxWidth: '100%', width: "100%", overflowX: 'hidden' }}
                expanded={isExpanded}
                onChange={handleAccordionChange}
            >
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                >
                    <Typography>Sorts</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ overflowX: 'hidden' }}>
                    {/* Sort Field Selector */}
                    <FormControl
                        fullWidth
                        margin="normal"
                    // variant="outlined" // To match existing MUI styling of similar dropdowns
                    >
                        <InputLabel>Sort Field</InputLabel>
                        <Select
                            sx={{ width: '100%' }}
                            label="Sort Field"
                            value={caseFilterState?.sortField}
                            onChange={(e) => {
                                setSortField(e.target.value);
                                setCaseFilterState({...caseFilterState, sortField: sortField});
                            }}
                        >
                            {/* <MenuItem value="fiscalYear">Fiscal Year</MenuItem>
                <MenuItem value="totalExpense">Total Expense</MenuItem>
                <MenuItem value="rndExpense">R&D Expense</MenuItem>
                <MenuItem value="rndPotential">R&D Potential</MenuItem> */}
                            <MenuItem value="createdTime">Created Time</MenuItem>
                        </Select>
                    </FormControl>

                    {/* Sort Order Selector */}
                    <FormControl
                        fullWidth
                        margin="normal"
                        variant="outlined" // To match existing MUI styling of similar dropdowns
                    >
                        <InputLabel>Sort Order</InputLabel>
                        <Select
                            label="Sort Order"
                            value={caseFilterState?.sortOrder}
                            onChange={(e) => { 
                                setSortOrder(e.target.value);
                                setCaseFilterState({...caseFilterState, sortOrder: sortOrder});
                            }}
                            sx={{ width: '100%' }}
                        >
                            <MenuItem value="ascending">Ascending</MenuItem>
                            <MenuItem value="descending">Descending</MenuItem>
                        </Select>
                    </FormControl>
                    {/* <Box sx={{ display: "flex", justifyContent: "flex-end", padding: "0%" }}>
                        <ActionButton
                            label="Apply"
                            color="#00A398"
                            onClick={CaseSort} />
                    </Box> */}
                </AccordionDetails>
            </Accordion>
        </Box>
    );
}

export default CaseFilter;