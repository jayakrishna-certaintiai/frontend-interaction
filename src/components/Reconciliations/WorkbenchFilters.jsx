import { Box } from "@mui/material";
import React, { useContext, useState } from "react";
import { FilterListContext } from "../../context/FiltersListContext";
import { WorkbenchContext } from "../../context/WorkbenchContext";
import CompanySelector from "../FilterComponents/CompanySelector";
import MonthSelector from "../FilterComponents/MonthSelector.";
import ProjectSelector from "../FilterComponents/ProjectSelector";
import TimesheetSelector from "../FilterComponents/TimesheetSelector";

function WorkbenchFilters() {
  const {timesheetList, clientList} = useContext(FilterListContext)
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
        clients={clientList}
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
