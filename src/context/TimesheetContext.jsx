import React, { createContext, useState } from "react";
import { BaseURL } from "../constants/Baseurl";
import axios from "axios";

export const TimesheetContext = createContext();

export const TimesheetProvider = ({ children }) => {
  const [timesheets, setTimesheets] = useState([]);
  const [timesheetFilterState, setTimesheetFilterState] = useState({
    companyId: [],
    company: "",
    month: "",
    nonRnDHours: [1, 5000],
    rnDHours: [1, 5000],
    uncertainHours: [1, 5000],
    reconciledHours: [1, 5000],
  });
  const [clearTimesheetFilterTrigger, setClearTimesheetFilterTrigger] = useState(false);
  const [isTimesheetFilterApplied, setIsTimesheetFilterApplied] = useState(false);

  const triggerTimesheetClearFilters = () => {
    setClearTimesheetFilterTrigger((prev) => !prev);
  };

  const fetchTimesheets = async (options = {}) => {
    const userId = localStorage.getItem("userid");
    const queryParams = new URLSearchParams();
    if (options.companyIds)
      queryParams.append("companyIds", JSON.stringify(options.companyIds));
    if (options.minProjects)
      queryParams.append("minProjects", options.minProjects);
    if (options.maxProjects)
      queryParams.append("maxProjects", options.maxProjects);
    const queryString = queryParams.toString();
    const url = `${BaseURL}/api/v1/timesheets/${userId}/1/timesheet-logs${
      queryString ? `?${queryString}` : ""
    }`;
    console.log(queryString);
    try {
      const response = await axios.get(url);
      setTimesheets(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <TimesheetContext.Provider
      value={{
        timesheetFilterState,
        setTimesheetFilterState,
        timesheets,
        fetchTimesheets,
        triggerTimesheetClearFilters,
        clearTimesheetFilterTrigger,
        isTimesheetFilterApplied,
        setIsTimesheetFilterApplied,
      }}
    >
      {children}
    </TimesheetContext.Provider>
  );
};
