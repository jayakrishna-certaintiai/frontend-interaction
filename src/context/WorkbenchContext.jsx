import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import { BaseURL } from "../constants/Baseurl";

export const WorkbenchContext = createContext();

export const WorkbenchProvider = ({ children }) => {
  const [workbenchData, setWorkbenchData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [workbenchFilterState, setWorkbenchFilterState] = useState({
    companyId: "",
    projectId: "",
    timesheetId: "",
    month: "",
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

  useEffect(() => {
    const fetchWorkbenchData = async (options = {}) => {
      const userId = localStorage.getItem("userid");
      const queryParams = new URLSearchParams();
      if (options.reconcileStatus)
        queryParams.append(
          "reconcileStatus",
          JSON.stringify(options.reconcileStatus)
        );
      if (options.companyId) queryParams.append("companyId", options.companyId);
      if (options.timesheetId)
        queryParams.append("timesheetId", options.timesheetId);
      if (options.projectId) queryParams.append("projectId", options.projectId);
      if (options.timesheetMonth)
        queryParams.append("timesheetMonth", options.timesheetMonth);

      const queryString = queryParams.toString();
      const url = `${BaseURL}/api/v1/reconciliations/${userId}/1/get-reconciliations${
        queryString ? `?${queryString}` : ""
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

    fetchWorkbenchData();
  }, []);

  return (
    <WorkbenchContext.Provider
      value={{
        workbenchData,
        loading,
        error,
        workbenchFilterState,
        setClearWorkbenchFilterTrigger,
        setWorkbenchFilterState,
        setIsWorkbenchFilterApplied,
        clearWorkbenchFilterTrigger,
        isWorkbenchFilterApplied,
        triggerWorkbenchClearFilters
      }}
    >
      {children}
    </WorkbenchContext.Provider>
  );
};
