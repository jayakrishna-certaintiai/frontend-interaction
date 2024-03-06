import axios from "axios";
import React, { createContext, useState } from "react";
import { BaseURL } from "../constants/Baseurl";
import { pinnedString } from "../constants/PinnedString";
import { parsePinnedString } from "../utils/helper/ParsePinnedString";

export const WorkbenchContext = createContext();

export const WorkbenchProvider = ({ children }) => {
  const pinnedObject = parsePinnedString(pinnedString);
  const [workbenchData, setWorkbenchData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentState, setCurrentState] = useState(
    pinnedObject?.WB === "ALL"
      ? "All Workbench"
      : pinnedObject?.WB === "OPEN"
      ? "Open Workbench"
      : "Closed Workbench"
  );
  const [workbenchFilterState, setWorkbenchFilterState] = useState({
    companyId: [],
    projectId: [],
    timesheetId: [],
    month: [],
    company: "",
    project: "",
  });

  const [clearWorkbenchFilterTrigger, setClearWorkbenchFilterTrigger] =
    useState(false);
  const [isWorkbenchFilterApplied, setIsWorkbenchFilterApplied] =
    useState(false);

  const triggerWorkbenchClearFilters = () => {
    setClearWorkbenchFilterTrigger((prev) => !prev);
  };

  const fetchWorkbenchData = async (options = {}) => {
    console.log("options:", options);
    const userId = localStorage.getItem("userid");
    const queryParams = new URLSearchParams();
    let queryStr;
    if (currentState === "All Workbench") {
      queryStr = "";
    } else if (currentState === "Open Workbench") {
      queryStr = "reconcileStatus=['Open']";
    } else {
      queryStr = "reconcileStatus=['Closed']";
    }
    const isValidValue = (value) =>
      value !== null &&
      value !== undefined &&
      !(Array.isArray(value) && value.length === 0);

    if (isValidValue(options.companyId))
      queryParams.append("companyId", JSON.stringify(options.companyId));
    if (isValidValue(options.timesheetId))
      queryParams.append("timesheetId", JSON.stringify(options.timesheetId));
    if (isValidValue(options.projectId))
      queryParams.append("projectId", JSON.stringify(options.projectId));
    if (isValidValue(options.timesheetMonth))
      queryParams.append(
        "timesheetMonth",
        JSON.stringify(options.timesheetMonth)
      );

    const queryString = queryParams.toString();
    const url = `${BaseURL}/api/v1/reconciliations/${userId}/1/get-reconciliations${
      queryString ? `?${queryString}` : `?${queryStr}`
    }`;

    try {
      const response = await axios.get(url);
      setWorkbenchData(response.data.data);
      setLoading(false);
    } catch (error) {
      setError(error);
      setLoading(false);
    }
  };

  return (
    <WorkbenchContext.Provider
      value={{
        workbenchData,
        fetchWorkbenchData,
        currentState,
        setCurrentState,
        loading,
        error,
        workbenchFilterState,
        setClearWorkbenchFilterTrigger,
        setWorkbenchFilterState,
        setIsWorkbenchFilterApplied,
        clearWorkbenchFilterTrigger,
        isWorkbenchFilterApplied,
        triggerWorkbenchClearFilters,
      }}
    >
      {children}
    </WorkbenchContext.Provider>
  );
};
