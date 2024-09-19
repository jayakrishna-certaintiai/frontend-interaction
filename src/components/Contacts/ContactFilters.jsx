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
  Drawer,
  IconButton
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { ContactContext } from "../../context/ContactContext";
import { FilterListContext } from "../../context/FiltersListContext";
import CompanySelector from "../FilterComponents/CompanySelector";
import TitleSelector from "../FilterComponents/TitleSelector";
import { titles } from "../../constants/Titles";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import { Authorization_header } from "../../utils/helper/Constant";
import ActionButton from "../FilterComponents/ActionButton";
import ClientSelect from "../Documents/ModalComponents/ClientSelect";
import CancelIcon from "@mui/icons-material/Cancel";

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

const styles = {
  drawerPaper: {
    "& .MuiDrawer-paper": {
      height: "72.5%",
      display: "flex",
      flexDirection: "column",
      marginTop: "11.5rem",
      marginLeft: "20px",
      borderBottom: "1px solid #E4E4E4",
      borderTopLeftRadius: "20px",
      borderTopRightRadius: "20px",
      borderLeft: "1px solid #E4E4E4",
      width: "17rem"
    },
  },
  drawerContainer: {
    display: "flex",
    flexDirection: "column",
    flex: 10,
    height: "40.5%",
  },
  header: {
    display: "flex",
    alignItems: "center",
    borderBottom: "1px solid #E4E4E4",
    borderTop: "1px solid #E4E4E4",
    px: 2,
    height: "35px",
    justifyContent: "space-between",
  },
  title: {
    fontWeight: "500",
    textTransform: "capitalize",
    marginRight: '-2px',
    color: 'black',
    fontSize: '16px',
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
};

function ContactFilters({ clientData, handleClose, open, page, documentType, onApplyFilters }) {
  const {
    contactFilterState,
    setContactFilterState,
    clearContactFilterCounter,
    setIsContactFilterApplied,
    triggerContactClearFilters,
  } = useContext(ContactContext);
  const { clientList } = useContext(FilterListContext);
  const [company, setCompany] = useState(contactFilterState.company || []);
  const [showCompany, setShowCompany] = useState(false);
  const [employeeTitles, setEmployeeTitle] = useState(contactFilterState.employeeTitles || []);
  const [showEmployeetitles, setShowEmployeeTitles] = useState(false);
  const [employeeTitleList, setEmployeetitleList] = useState([]);
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [open]);

  useEffect(() => {
    setContactFilterState({
      ...contactFilterState,
      companyId: [
        clientList?.find((client) => client?.companyName === company)
          ?.companyId,
      ],
      employeeId: employeeTitleList?.find((emp) => emp?.employeeTitleName === employeeTitles)
        ?.employeeId,
      company: company,
      employeeTitles: employeeTitles,
    });
  }, [company, employeeTitles]);

  useEffect(() => {
    setContactFilterState(prev => ({
      ...contactFilterState,
      employeeTitles: [],
      company: [],
    }));
  }, [employeeTitles, company]);

  const fetchData = async () => {
    try {
      if (contactFilterState?.companyId) {
        const response = await axios.get(
          `${BaseURL}/api/v1/contacts/${localStorage.getItem("userid")}/get-contacts-roles`, Authorization_header()
        );
        setEmployeetitleList(response?.data?.data);
      } else {
        console.error("companyId not available in data object");
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [contactFilterState?.companyId]);

  useEffect(() => {
    if (clearContactFilterCounter) {
      setCompany([]);
      setEmployeeTitle([]);
      setContactFilterState({
        ...contactFilterState,
        company: [],
        employeeTitles: [],
      });
      setShowCompany(false);
      setShowEmployeeTitles(false);
    }
  }, [clearContactFilterCounter]);

  const clearFilters = () => {
    setCompany([]);
    setEmployeeTitle([]);
    setContactFilterState({
      ...contactFilterState,
      company: [],
      employeeTitles: [],
    });
    onApplyFilters({});
    triggerContactClearFilters();
    setIsContactFilterApplied(false);
  };

  const applyFilters = () => {
    const filters = {
      ...(company.length > 0 && { company }),
      ...(employeeTitles.length > 0 && { employeeTitles }),
    };

    onApplyFilters(filters);
  };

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
          <Typography sx={styles.title}>Contact Filter</Typography>
          <IconButton onClick={handleClose} sx={styles.closeButton}>
            <CancelIcon />
          </IconButton>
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
              <FormControlLabel
                control={
                  <Checkbox
                    checked={showCompany}
                    onChange={() => setShowCompany(prev => !prev)}
                    sx={{
                      '&.Mui-checked': { color: '#00A398' },
                      '& .MuiSvgIcon-root': { fontSize: 20 },
                    }}
                  />
                }
                label="Account"
              />
              <Collapse in={showCompany}>
                <CompanySelector
                  clients={clientList}
                  company={company}
                  setCompany={setCompany}
                />
              </Collapse>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={showEmployeetitles}
                    onChange={() => setShowEmployeeTitles(prev => !prev)}
                    sx={{
                      '&.Mui-checked': { color: '#00A398' },
                      '& .MuiSvgIcon-root': { fontSize: 20 },
                    }}
                  />
                }
                label="Employee Title"
              />
              <Collapse in={showEmployeetitles}>
                <TitleSelector
                  employeeTitles={employeeTitles}
                  employeeTitleList={employeeTitleList}
                  setEmployeeTitle={setEmployeeTitle}
                />
              </Collapse>
            </AccordionDetails>
          </Accordion>
        </Box>
        <Box sx={styles.footer}>
          <ActionButton
            label="Clear"
            color={styles.clearButton.color}
            onClick={clearFilters}
          />
          <ActionButton
            label="Apply"
            color={styles.applyButton.color}
            onClick={applyFilters}
          />
        </Box>
      </Box>
    </Drawer>
  );
}

export default ContactFilters;
