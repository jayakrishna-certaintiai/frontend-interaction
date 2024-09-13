import {
    Box,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    FormControlLabel,
    Checkbox,
    Collapse,
    Typography,
    TextField,
} from "@mui/material";
import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";
import { ClientContext } from "../../context/ClientContext";
import LocationFilter from "../FilterComponents/LocationFilter";
import SliderInput from "../FilterComponents/SliderInput";
import { Authorization_header } from "../../utils/helper/Constant";

const triangleStyle = {
    display: 'inline-block',
    width: 0,
    height: 0,
    marginTop: "5px",
    marginRight: '10px',
    borderLeft: '8px solid transparent',
    borderRight: '8px solid transparent',
    borderBottom: '12px solid black',
    transition: 'transform 0.3s ease',
};

function AccountFilters({ clientData }) {
    const {
        clientFilters,
        setClientFilters,
        clearClientFilterTrigger,
    } = useContext(ClientContext);

    const [company, setCompany] = useState(clientFilters.company);
    const [billingCountry, setBillingCountry] = useState(clientFilters.billingCountry);
    const [billingCountryList, setBillingCountryList] = useState([]);
    const [showBillingCountry, setShowBillingCountry] = useState(false);
    const [showProjectsCount, setShowProjectsCount] = useState(false);
    const [showTotalProjectCost, setShowTotalProjectCost] = useState(false);
    const [showRnDCost, setShowRnDCost] = useState(false);
    const [isAccordionOpen, setIsAccordionOpen] = useState(false);

    const handleFilterChange = ({ field, scale }) => (event, newValue) => {
        const value = newValue ?? event.target.value;

        setClientFilters((prev) => {
            if (scale === "min" || scale === "max") {
                // Ensure the field is an array
                const updatedField = Array.isArray(prev[field]) ? [...prev[field]] : [];

                // Update the appropriate index based on scale
                if (scale === "min") {
                    updatedField[0] = value;
                } else if (scale === "max") {
                    updatedField[1] = value;
                }

                return {
                    ...prev,
                    [field]: updatedField
                };
            } else {
                return {
                    ...prev,
                    [field]: value
                };
            }
        });
    };

    useEffect(() => {
        setClientFilters({
            ...clientFilters,
            companyId: [
                clientData?.find((client) => client?.companyName === company)?.companyId,
            ],
            company: company,
        });
    }, [company]);

    useEffect(() => {
        setClientFilters({
            ...clientFilters,
            billingCountry,
            countryId: [
                billingCountryList?.find((proj) => proj?.countryName === billingCountry)?.countryId,
            ],
            company: company,
        });
    }, [company, billingCountry]);

    useEffect(() => {
        setClientFilters({
            ...clientFilters,
            projectsCount: [0, 500000],
            billingCountry: "",
            totalProjectCost: [0, 500000],
            totalRnDCost: [0, 500000],
        });
    }, []);

    const fetchBillingCountryList = async () => {
        let url;
        if (clientFilters.companyId) {
            url = `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/get-companys-billing-country?companyIds=${JSON.stringify(
                clientFilters.companyId
            )}`;
        } else {
            url = `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/get-companys-billing-country`;
        }

        try {
            const response = await axios.get(url, Authorization_header());
            setBillingCountryList(response?.data?.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchBillingCountryList();
    }, [clientFilters.companyId]);

    useEffect(() => {
        if (clearClientFilterTrigger) {
            setBillingCountry("");
            setCompany("");
            setClientFilters({
                ...clientFilters,
                projectsCount: [0, 500000],
                billingCountry: "",
                totalProjectCost: [0, 500000],
                totalRnDCost: [0, 500000],
            });
            // Reset all checkboxes to unselected
            setShowBillingCountry(false);
            setShowProjectsCount(false);
            setShowTotalProjectCost(false);
            setShowRnDCost(false);
        }
    }, [clearClientFilterTrigger]);


    const textFieldStyles = {
        fontSize: '0.82rem',
        padding: '2px 0px',
    };
    const handleCheckboxChange = (checkboxSetter) => () => {
        checkboxSetter((prev) => !prev);
    };
    return (
        <Box>
            <Accordion
                sx={{
                    // maxWidth: '100%',
                    overflowX: 'hidden',
                    backgroundColor: isAccordionOpen ? '#FFFFFF' : 'transparent',
                    '&:hover': { backgroundColor: '#FFFFFF' },
                    boxShadow: 'none',
                    borderRadius: "20px",
                    width: "100%"
                }}
                expanded={isAccordionOpen}
            >
                <AccordionSummary
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                    onClick={() => setIsAccordionOpen(!isAccordionOpen)}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        cursor: 'pointer',
                        backgroundColor: isAccordionOpen ? '#e0e0e0' : 'transparent',
                        '&:hover': { backgroundColor: '#03A69B1A' },
                        padding: '10px',
                        height: "12px",
                    }}
                >
                    <Box
                        sx={{
                            ...triangleStyle,
                            transform: isAccordionOpen ? 'rotate(180deg)' : 'rotate(90deg)',
                            borderBottomColor: isAccordionOpen ? 'black' : 'black',
                            height: "10px",
                        }}
                    />
                    <Typography
                        sx={{
                            color: 'black',
                            fontSize: '16px',
                            '&:hover': { color: '#00A398' },
                        }}
                    >
                        Filter by Fields
                    </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ overflowX: 'hidden' }}>
                    {/* Billing Country with checkbox */}
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={showBillingCountry}
                                onChange={() => setShowBillingCountry(prev => !prev)}
                                sx={{
                                    '&.Mui-checked': {
                                        color: '#00A398',
                                    },
                                    '& .MuiSvgIcon-root': {
                                        fontSize: 20,
                                    },
                                }}
                            />
                        }
                        label="Billing Country"
                    />
                    <Collapse in={showBillingCountry}>
                        <LocationFilter
                            billingCountry={billingCountry}
                            billingCountryList={billingCountryList}
                            setBillingCountry={setBillingCountry}
                        />
                    </Collapse>

                    {/* Projects Count Slider with checkbox */}
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={showProjectsCount}
                                onChange={() => setShowProjectsCount(prev => !prev)}
                                sx={{
                                    '&.Mui-checked': {
                                        color: '#00A398',
                                    },
                                    '& .MuiSvgIcon-root': {
                                        fontSize: 20,
                                    },
                                }}
                            />
                        }
                        label="No. Of Projects"
                    />
                    <Collapse in={showProjectsCount}>
                        {/* {console.log(clientFilters.projectsCount.min)
                        } */}
                        <Box display="flex" gap={5}>
                            <TextField
                                // label="Min"
                                name="min"
                                type="number"
                                value={clientFilters.projectsCount[0] ? clientFilters.projectsCount[0] : undefined}
                                onChange={handleFilterChange({ field: "projectsCount", scale: "min" })}
                                placeholder="Min Value"
                                fullWidth
                                InputProps={{
                                    sx: {
                                        height: '32px',
                                        width: "100px",
                                        borderRadius: "20px",
                                    },
                                    style: textFieldStyles,
                                }}
                                InputLabelProps={{
                                    // Keeps label visible
                                    style: { width: '100%', marginTop: "-10px" },
                                }}
                            />
                            <TextField
                                // label="Max"
                                name="max"
                                type="number"
                                value={clientFilters.projectsCount.max}
                                onChange={handleFilterChange({ field: "projectsCount", scale: "max" })}
                                fullWidth
                                placeholder="Max Value"
                                sx={{ marginRight: "10px" }}
                                InputProps={{
                                    sx: {
                                        height: '32px',
                                        width: "100px",
                                        borderRadius: "20px",
                                        paddingLeft: "20px"
                                    },
                                    style: textFieldStyles,
                                }}
                            />
                        </Box>
                    </Collapse>
                    {/* Total Project Cost Slider with checkbox */}
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={showTotalProjectCost}
                                onChange={() => setShowTotalProjectCost(prev => !prev)}
                                sx={{
                                    '&.Mui-checked': {
                                        color: '#00A398',
                                    },
                                    '& .MuiSvgIcon-root': {
                                        fontSize: 20,
                                    },
                                }}
                            />
                        }
                        label="Total Expense"
                    />
                    {/* <Collapse in={showTotalProjectCost}>
                        <SliderInput
                            initialMin={0}
                            initialMax={500000}
                            value={clientFilters?.totalProjectCost}
                            onChange={handleFilterChange("totalProjectCost")}
                            // label="Total Expense"
                            minWidth={220}
                        />
                    </Collapse> */}

                    <Collapse in={showTotalProjectCost}>
                        <Box display="flex" gap={5}>
                            <TextField
                                name="min"
                                type="number"
                                value={clientFilters.totalProjectCost?.min}
                                onChange={handleFilterChange({ field: "totalProjectCost", scale: "min" })}
                                placeholder="Min Value"
                                fullWidth
                                InputProps={{
                                    sx: {
                                        height: '32px',
                                        width: "100px",
                                        borderRadius: "20px",
                                        paddingLeft: "20px"
                                    },
                                    style: textFieldStyles,
                                }}
                                InputLabelProps={{
                                    style: { width: '100%', marginTop: "-10px" },
                                }}
                            />
                            <TextField
                                name="max"
                                type="number"
                                value={clientFilters.totalProjectCost?.max}
                                onChange={handleFilterChange({ field: "totalProjectCost", scale: "max" })}
                                fullWidth
                                placeholder="Max Value"
                                sx={{ marginRight: "10px" }}
                                InputProps={{
                                    sx: {
                                        height: '32px',
                                        width: "100px",
                                        borderRadius: "20px",
                                    },
                                    style: textFieldStyles,
                                }}
                            />
                        </Box>
                    </Collapse>


                    {/* R&D Cost Slider with checkbox */}
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={showRnDCost}
                                onChange={() => setShowRnDCost(prev => !prev)}
                                sx={{
                                    '&.Mui-checked': {
                                        color: '#00A398',
                                    },
                                    '& .MuiSvgIcon-root': {
                                        fontSize: 20,
                                    },
                                }}
                            />
                        }
                        label="R&D Expense"
                    />
                    {/* <Collapse in={showRnDCost}>
                        <SliderInput
                            initialMin={0}
                            initialMax={500000}
                            minWidth={220}
                            // label="R&D Expense"
                            value={clientFilters?.totalRnDCost}
                            onChange={handleFilterChange("totalRnDCost")}
                        />
                    </Collapse> */}
                    <Collapse in={showRnDCost}>
                        <Box display="flex" gap={5}>
                            <TextField
                                name="min"
                                type="number"
                                value={clientFilters.totalRnDCost?.min}
                                onChange={handleFilterChange({ field: "totalRnDCost", scale: "min" })}
                                placeholder="Min Value"
                                fullWidth
                                InputProps={{
                                    sx: {
                                        height: '32px',
                                        width: "100px",
                                        borderRadius: "20px",
                                    },
                                    style: textFieldStyles,
                                }}
                            />
                            <TextField
                                name="max"
                                type="number"
                                value={clientFilters.totalRnDCost?.max}
                                onChange={handleFilterChange({ field: "totalRnDCost", scale: "max" })}
                                fullWidth
                                placeholder="Max Value"
                                sx={{ marginRight: "10px" }}
                                InputProps={{
                                    sx: {
                                        height: '32px',
                                        width: "100px",
                                        borderRadius: "20px",
                                    },
                                    style: textFieldStyles,
                                }}
                            />
                        </Box>
                    </Collapse>
                </AccordionDetails>
            </Accordion>
        </Box>
    );
}

export default AccountFilters;
