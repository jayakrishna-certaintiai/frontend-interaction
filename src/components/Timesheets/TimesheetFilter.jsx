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
import React, { useContext, useEffect, useState } from "react";
import { TimesheetContext } from "../../context/TimesheetContext";
import CompanySelector from "../FilterComponents/CompanySelector";
import MonthSelector from "../FilterComponents/MonthSelector.";
import SliderInput from "../FilterComponents/SliderInput";
import { MonthNames } from "../../constants/Months";
import ActionButton from "../FilterComponents/ActionButton";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

function TimesheetFilters({ clientData, getTimeSheetSortParams, TimeSheetSort }) {
  const {
    timesheetFilterState,
    setTimesheetFilterState,
    clearTimesheetFilterTrigger,
  } = useContext(TimesheetContext);
  const [company, setCompany] = useState(timesheetFilterState.company);
  const [monthName, setMonthName] = useState(timesheetFilterState.monthName);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const handleFilterChange = (field) => (event, newValue) => {
    const value = newValue ?? event.target.value;
    setTimesheetFilterState({
      ...timesheetFilterState,
      [field]: value,
    });
  };

  useEffect(() => {
    getTimeSheetSortParams({ sortField: sortField, sortOrder: sortOrder });
  }, [sortField, sortOrder])

  useEffect(() => {
    setTimesheetFilterState({
      ...timesheetFilterState,
      companyId: [
        clientData?.find((client) => client?.companyName === company)
          ?.companyId,
      ],
      company: company,
    });
  }, [company]);
  useEffect(() => {
    setTimesheetFilterState({
      ...timesheetFilterState,
      month: [monthName],
      monthName: monthName,
    });
  }, [monthName]);
  useEffect(() => {
    if (clearTimesheetFilterTrigger) {
      setCompany("");
      setMonthName("");
      setTimesheetFilterState({
        ...timesheetFilterState,
        companyId: [],
        company: "",
        monthName: "",
        month: [],
        nonRnDHours: [0, 5000],
        rnDHours: [0, 5000],
        uncertainHours: [0, 5000],
        reconciledHours: [0, 5000],
      });
    }
  }, [clearTimesheetFilterTrigger]);

  return (
    <Box>
      <CompanySelector
        clients={clientData}
        company={company}
        setCompany={setCompany}
      />
      <MonthSelector
        monthNames={MonthNames}
        month={monthName}
        setMonth={setMonthName}
      />
      <SliderInput
        minWidth={220}
        label="Non R&D Hours"
        value={timesheetFilterState?.nonRnDHours}
        onChange={handleFilterChange("nonRnDHours")}
        min={0}
        max={100000}
      />
      <SliderInput
        minWidth={220}
        label="R&D Hours"
        value={timesheetFilterState?.rnDHours}
        onChange={handleFilterChange("rnDHours")}
        min={0}
        max={100000}
      />
      <SliderInput
        minWidth={220}
        label="Uncertain Hours"
        value={timesheetFilterState?.uncertainHours}
        onChange={handleFilterChange("uncertainHours")}
        min={0}
        max={100000}
      />
      <SliderInput
        minWidth={220}
        label="Reconciled Hours"
        value={timesheetFilterState?.reconciledHours}
        onChange={handleFilterChange("reconciledHours")}
        min={0}
        max={100000}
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
              <MenuItem value="fiscalYear">Fiscal Year</MenuItem>
              <MenuItem value="totalHours">Total Hours</MenuItem>
              <MenuItem value="uploadedOn">Uploaded On</MenuItem>
              {/* <MenuItem value="rndPotential">R&D Potential</MenuItem>
                <MenuItem value="createdTime">Created Time</MenuItem> */}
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
              onClick={TimeSheetSort} />
          </Box>
        </AccordionDetails>

      </Accordion>
    </Box>
  );
}

export default TimesheetFilters;
