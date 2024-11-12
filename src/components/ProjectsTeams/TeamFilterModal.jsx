import { Accordion, Drawer, InputAdornment, InputBase } from "@mui/material";
import { useEffect, useState } from "react";

const styles = {
    drawerPaper: {
        "& .MuiDrawer-paper": {
            // borderRadius: "20px",
            height: "72.5%",
            display: "flex",
            flexDirection: "column",
            marginTop: "13.9rem",
            marginLeft: "20px",
            borderBottom: "1px solid #E4E4E4",
            borderTopLeftRadius: "20px",
            borderTopRightRadius: "20px",
            borderLeft: "1px solid #E4E4E4",
        },
    },
    drawerContainer: {
        display: "flex",
        flexDirection: "column",
        flex: 10,
        marginTop: "-0%",
        width: "17rem"
    },
    header: {
        display: "flex",
        alignItems: "center",
        borderBottom: "1px solid #E4E4E4",
        borderTop: "1px solid #E4E4E4",
        px: 2,
        height: "45px",
        justifyContent: "space-between",
        backgroundColor: "#ececec",
    },
    title: {
        fontWeight: "500",
        textTransform: "capitalize",
        marginRight: '-2px',
        color: 'black',
        fontSize: '16px',
        position: "sticky",
        backgroundColor: "#ececec",
    },
    closeButton: {
        color: "#9F9F9F",
        "&:hover": { color: "#FD5707" },
        marginRight: "-15px"
    },
    accordion: {
        flex: 1,
        overflow: 'auto',
        backgroundColor: 'transparent',
    },
    accordionSummary: {
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer',
        backgroundColor: 'transparent',
        '&:hover': { backgroundColor: '#03A69B1A' },
        padding: '10px',
        marginTop: "-20px"
    },
    accordionDetails: {
        overflowX: 'hidden',
    },
    footer: {
        display: "flex",
        justifyContent: "flex-end",
        padding: "16px",
        borderTop: "1px solid #E4E4E4",
        marginTop: "1px",
        gap: 1,
    },
    textField: {
        fontSize: '0.82rem',
        padding: '2px 0px',
        height: '32px',
        width: "100px",
        borderRadius: "20px",
    },
    applyButton: {
        color: "#00A398",
    },
    clearButton: {
        color: "#9F9F9F",
    },
    searchBox: {
        mt: 1,
        alignItems: "center",
        display: "flex",
        p: 1,
        pl: 2,
        width: "115%"
    },
    inputBase: {
        borderRadius: "20px",
        width: "80%",
        height: "35px",
        border: "1px solid #9F9F9F",
        mr: 2,
    },
    searchIcon: {
        color: "#9F9F9F",
        ml: "3px",
        mr: "-3px",
        width: "20px",
        height: "20px",
    },
    inputStyle: {
        borderRadius: "20px",
        width: "90%",
        height: "37px",
        border: "1px solid #9F9F9F",
        mt: 2,
        ml: 1.5,
    },
};

const filterFields = [{ label: "Hourly Rate" }, { label: "Total Hours" }, { label: "Total Cost" }, { label: "Rnd Potential" }, { label: "Rnd Hours" }, { label: "Rnd Cost" }];

function TeamFilter({ open, handleClose, onApplyFilters }) {
    // const [company, setCompany] = useState(projectFilterState.company);
    // const [showCompany, setShowCompany] = useState(false);
    // const [projectList, setProjectList] = useState([]);
    // const [showProject, setShowProject] = useState(false);
    const [hourlyRate, setHourlyRate] = useState({ min: null, max: null });
    const [showHourlyRate, setShowHourlyRate] = useState(false);
    const [totalHours, setTotalHours] = useState({ min: null, max: null });
    const [showTotalHours, setShowTotalHours] = useState(false);
    const [totalCost, setTotalCost] = useState({ min: null, max: null });
    const [showTotalCost, setShowTotalCost] = useState(false);
    const [rndPotential, setRndPotential] = useState({ min: null, max: null });
    const [showRnd, setShowRnd] = useState(false);
    const [rndHours, setRndHours] = useState({ min: null, max: null });
    const [showRndHours, setShowRndHours] = useState(false);
    const [rndCost, setRndCost] = useState({ min: null, max: null });
    const [showRndCost, setShowRndCost] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearchInputChange = (event) => {
        const value = event.target.value.toLowerCase();
        setSearchTerm(value);
    };

    const fetchTeamMemberList = async () => {
        try {
            const url = `${BaseURL}/api/v1/projects/get-projects-filter-values`;
            const response = await axios.get(url, Authorization_header());
            const data = response?.data?.data || {};
            setCompany(data?.companyIds || []);
            setSpocNameList(data?.spocNames || []);
            setSpocEmailList(data?.spocEmails || []);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchTeamMemberList();
    }, []);

    useEffect(() => {
        if (clearTeamMemberFilterTrigger) {
            setHourlyRate({ min: null, max: null });
            setRndHours({ min: null, max: null });
            setRndCost({ min: null, max: null });
            setRndPotential({ min: null, max: null });
            setTotalCost({ min: null, max: null });
            setTotalHours({ min: null, max: null });
            setShowHourlyRate(false);
            setShowRnd(false);
            setShowRndHours(false);
            setShowRndCost(false);
            setShowTotalCost(false);
            setShowTotalHours(false);
            setClearTeamMemberFilterTrigger(false);
        }
    }, [clearTeamMemberFilterTrigger])

    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [open]);

    const applyFilter = () => { };

    const clearFilter = () => {
        setClearTeamMemberFilterTrigger(true);
    }

    return (
        <Drawer
            anchor="left"
            open={open}
            onClose={handleClose}
            variant="persistent"
            sx={styles.drawerPaper}
        >
            <Box sx={styles.drawerContainer}>
                <Box sx={styles.header}>
                    <Typography sx={styles.title}>
                        Team Member Filters
                    </Typography>
                </Box>
                <Box>
                    <InputBase
                        type="text"
                        placeholder="Search Field Here..."
                        startAdornment={
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        }
                        value={searchTerm}
                        onChange={handleSearchInputChange}
                        sx={styles.inputStyle}
                    />
                </Box>
                <Box sx={styles.accordion}>
                <Accordion
            sx={{
              height: "100%",
              overflow: 'auto',
              backgroundColor: isAccordionOpen ? '#FFFFFF' : 'transparent',
              '&:hover': { backgroundColor: '#FFFFFF' },
              boxShadow: 'none',
              borderRadius: "20px",
            }}
            expanded={isAccordionOpen}
          >
            <AccordionDetails sx={styles.accordionDetails}>
                <Box>
                    
                </Box>
            </AccordionDetails>
          </Accordion>
                </Box>
            </Box>
        </Drawer>
    );
}