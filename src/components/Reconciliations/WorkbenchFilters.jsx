import { Box } from "@mui/material";
import React from "react";
import CompanySelector from "../FilterComponents/CompanySelector";
import ProjectSelector from "../FilterComponents/ProjectSelector";
import TimesheetSelector from "../FilterComponents/TimesheetSelector";
import MonthSelector from "../FilterComponents/MonthSelector.";

function WorkbenchFilters() {
  return (
    <Box>
      <CompanySelector />
      <ProjectSelector />
      <TimesheetSelector/>
      <MonthSelector/>
    </Box>
  );
}

export default WorkbenchFilters;
