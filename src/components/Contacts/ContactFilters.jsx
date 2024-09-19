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
import PhonesFilter from "../FilterComponents/PhonesFilters";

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

function ContactFilters({ handleClose, open, onApplyFilters }) {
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
  const [employeeRoles, setEmployeeTitle] = useState(contactFilterState.employeeRoles || []);
  const [showEmployeetitles, setShowEmployeeTitles] = useState(false);
  const [phones, setPhones] = useState(contactFilterState.phones || []);
  const [phonesList, setPhonesList] = useState([]);
  const [showPhones, setShowPhones] = useState(false);
  const [employeeRolesList, setemployeeRolesList] = useState([]);
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [open]);

  useEffect(() => {
    setContactFilterState(prev => ({
      ...prev,
      companyIds: clientList?.find(client => client?.companyName === company)?.companyIds || [],
      employeeId: Array.isArray(employeeRolesList) ? employeeRolesList.find(emp => emp?.employeeTitleName === employeeRoles)?.employeeId : undefined,
      employeeId: Array.isArray(phonesList) ? phonesList.find(emp => emp?.employeePhone === phones)?.employeeId : undefined,
      company,
      employeeRoles,
      phones,
    }));
  }, [company, employeeRoles, employeeRolesList, phones, phonesList, clientList, setContactFilterState]);
  // useEffect(() => {
  //   setContactFilterState(prev => {
  //     const employeeId = Array.isArray(employeeRolesList)
  //       ? employeeRolesList.find(proj => proj?.employeeTitleName === employeeRoles)?.employeeId
  //       : undefined;

  //     return {
  //       ...prev,
  //       employeeRoles,
  //       employeeId,
  //     };
  //   });
  // }, [company, employeeRoles]);


  useEffect(() => {
    setContactFilterState(prev => ({
      ...contactFilterState,
      employeeRoles: [],
      company: [],
      phones: [],
    }));
  }, [employeeRoles, company, phones]);

  const fetchData = async () => {
    try {
      const url = `${BaseURL}/api/v1/contacts/get-contacts-filter-values`;
      const response = await axios.get(url, Authorization_header());
      const data = response?.data?.data || {};
      setCompany(data?.companies || []);
      setemployeeRolesList(data?.employeeRoles || []);
      setPhonesList(data?.phones || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [contactFilterState?.companyIds]);

  useEffect(() => {
    if (clearContactFilterCounter) {
      setCompany([]);
      setEmployeeTitle([]);
      setPhones([]);
      setContactFilterState(prev => ({
        ...prev,
        company: [],
        employeeRoles: [],
        phones: [],
      }));
      setShowCompany(false);
      setShowEmployeeTitles(false);
    }
  }, [clearContactFilterCounter, setContactFilterState]);

  let contactOptions;
  useEffect(() => {
    const shouldFetchWithFiltersContact =
      contactFilterState.company?.length > 0 ||
      contactFilterState.employeeRoles?.length > 0 ||
      contactFilterState.phones?.length > 0;
    if (shouldFetchWithFiltersContact) {
      contactOptions = {
        ...(contactFilterState.companyId?.length > 0 && {
          companyIds: contactFilterState.companyId,
        }),
        ...(contactFilterState.titleName !== "" && {
          employeeTitles: [contactFilterState.titleName],
        }),
        ...(contactFilterState.phones !== "" && {
          phones: [contactFilterState.phones],
        }),
      };
    }
  }, [contactFilterState]);

  const clearFilters = () => {
    setCompany([]);
    setEmployeeTitle([]);
    setPhones([]);
    setContactFilterState({
      ...contactFilterState,
      company: [],
      employeeRoles: [],
      phones: [],
    });
    onApplyFilters({});
    triggerContactClearFilters();
    setIsContactFilterApplied(false);
  };
  console.log('onApplyFilters:', onApplyFilters);
  const applyFilters = () => {
    const filters = {
      ...(company.length > 0 && { company }),
      ...(employeeRoles.length > 0 && { employeeRoles }),
      ...(phones.length > 0 && { phones }),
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
          <Typography sx={styles.title}>Employee Filter</Typography>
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
                  clientList={clientList}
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
                  employeeRoles={employeeRoles}
                  employeeRolesList={employeeRolesList}
                  setEmployeeTitle={setEmployeeTitle}
                />
              </Collapse>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={showPhones}
                    onChange={() => setShowPhones(prev => !prev)}
                    sx={{
                      '&.Mui-checked': { color: '#00A398' },
                      '& .MuiSvgIcon-root': { fontSize: 20 },
                    }}
                  />
                }
                label="Employee contact"
              />
              <Collapse in={showPhones}>
                <PhonesFilter
                  phones={phones}
                  phonesList={phonesList}
                  setPhones={setPhones}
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
