import { Box } from "@mui/material";
import React, { useContext, useState } from "react";
import CompanySelector from "../FilterComponents/CompanySelector";
import ProjectSelector from "../FilterComponents/ProjectSelector";
import TimesheetSelector from "../FilterComponents/TimesheetSelector";
import MonthSelector from "../FilterComponents/MonthSelector.";
import { ClientContext } from "../../context/ClientContext";
import { WorkbenchContext } from "../../context/WorkbenchContext";
import { FilterListContext } from "../../context/FiltersListContext";

function WorkbenchFilters() {
  const { clientData } = useContext(ClientContext);
  const {timesheetList} = useContext(FilterListContext)
  const [company, setCompany] = useState("");
  const [project, setProject] = useState("");
  const [timesheet, setTimesheet] = useState("");
  const {
    workbenchFilterState,
    setWorkbenchFilterState,
    clearWorkbenchFilterTrigger,
  } = useContext(WorkbenchContext);

  console.log("first:", timesheetList)
  return (
    <Box>
      <CompanySelector
        clients={clientData}
        company={company}
        setCompany={setCompany}
      />
      <ProjectSelector />
      <TimesheetSelector />
      <MonthSelector />
    </Box>
  );
}

export default WorkbenchFilters;
