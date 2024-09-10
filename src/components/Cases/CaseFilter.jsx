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

const CaseFilter = ({ clientData, getCaseSortParams, CaseSort }) => {
    const {
        caseFilterState,
        setCaseFilterState,
        clearCaseFilterTrigger,
    } = useContext(CaseContext);
    const [companyName, setCompany] = useState(caseFilterState.companyName);
    const [sortField, setSortField] = useState("");
    const [sortOrder, setSortOrder] = useState("");
    useEffect(() => {
        setCaseFilterState({
            ...caseFilterState,
            companyId: [
                clientData?.find((client) => client?.companyName === companyName)
                    ?.companyId,
            ],
            companyName: companyName,
        });
    }, [companyName]);


    useEffect(() => {
        getCaseSortParams({ sortField: sortField, sortOrder: sortOrder });
    }, [sortField, sortOrder]);

    useEffect(() => {
        if (clearCaseFilterTrigger) {
            setCompany("");
            setCaseFilterState({
                ...caseFilterState,
                companyId: [],
                companyName: "",
            });
        }
    }, [clearCaseFilterTrigger]);

    useEffect(() => {
        companyName && setCaseFilterState({
            ...caseFilterState,
            companyName: companyName,
        })
    }, [companyName]);

    useEffect(() => {
        sortField && setCaseFilterState({
            ...caseFilterState,
            sortField: sortField
        })
    }, [sortField]);

    useEffect(() => {
        sortOrder && setCaseFilterState({
            ...caseFilterState,
            sortOrder: sortOrder
        })
    }, [sortOrder]);

    useEffect(() => {
        console.log("the case filter state, CaseFilter.jsx :",caseFilterState);
    }, [caseFilterState])

    return (
        <Box>
            {console.log("the case fileter state in CaseFiletr.jsx :",caseFilterState)}
            <CompanySelector
                clients={clientData}
                company={caseFilterState?.companyName}
                setCompany={setCompany}
            />
            <Accordion sx={{ maxWidth: '100%', overflowX: 'hidden' }}>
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
                            value={sortField}
                            onChange={(e) => setSortField(e.target.value)}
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
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            sx={{ width: '100%' }}
                        >
                            <MenuItem value="ascending">Ascending</MenuItem>
                            <MenuItem value="descending">Descending</MenuItem>
                        </Select>
                    </FormControl>
                    <Box sx={{ display: "flex", justifyContent: "flex-end", padding: "0%" }}>
                        <ActionButton
                            label="Apply"
                            color="#00A398"
                            onClick={CaseSort} />
                    </Box>
                </AccordionDetails>
            </Accordion>
        </Box>
    );
}

export default CaseFilter;