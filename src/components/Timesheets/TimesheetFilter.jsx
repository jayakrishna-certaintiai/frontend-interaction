import { Box } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { PortfolioContext } from "../../context/PortfolioContext";
import CompanySelector from "../FilterComponents/CompanySelector";
import SliderInput from "../FilterComponents/SliderInput";
import { TimesheetContext } from "../../context/TimesheetContext";

function TimesheetFilters({ clientData }) {
  const { timesheetFilterState } = useContext(TimesheetContext);
  const [company, setCompany] = useState("");

  //   const handleFilterChange = (field) => (event, newValue) => {
  //     const value = newValue ?? event.target.value;
  //     // console.log(`Changing ${field} to:`, value);
  //     setPortfolioFilters({
  //       ...portfolioFilters,
  //       [field]: value,
  //     });
  //   };
  //   useEffect(() => {
  //     setPortfolioFilters({
  //       ...portfolioFilters,
  //       companyId: [
  //         clientData?.find((client) => client?.companyName === company)
  //           ?.companyId,
  //       ],
  //       company: company,
  //     });
  //   }, [company]);
  //   useEffect(() => {
  //     if (clearPortfolioFilterTrigger) {
  //       setCompany("");
  //       setPortfolioFilters({
  //         ...portfolioFilters,
  //         companyId: [],
  //         NoOfProjects: [1, 500],
  //         company: "",
  //       });
  //     }
  //   }, [clearPortfolioFilterTrigger]);
  //   useEffect(() => {
  //     console.log(company);
  //   }, [company]);
  return (
    <Box>
      <CompanySelector
        clients={clientData}
        company={company}
        setCompany={setCompany}
      />
      <SliderInput
        minWidth={220}
        label="Non R&D Hours"
        value={timesheetFilterState?.nonRnDHours}
        // onChange={handleFilterChange("NoOfProjects")}
        min={0}
        max={100000}
      />
      <SliderInput
        minWidth={220}
        label="R&D Hours"
        value={timesheetFilterState?.rnDHours}
        // onChange={handleFilterChange("NoOfProjects")}
        min={0}
        max={100000}
      />
      <SliderInput
        minWidth={220}
        label="Uncertain Hours"
        value={timesheetFilterState?.uncertainHours}
        // onChange={handleFilterChange("NoOfProjects")}
        min={0}
        max={100000}
      />
      <SliderInput
        minWidth={220}
        label="Reconciled Hours"
        value={timesheetFilterState?.reconciledHours}
        // onChange={handleFilterChange("NoOfProjects")}
        min={0}
        max={100000}
      />
    </Box>
  );
}

export default TimesheetFilters;
