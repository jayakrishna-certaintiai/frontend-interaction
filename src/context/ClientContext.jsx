import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import { BaseURL } from "../constants/Baseurl";
import { parsePinnedString } from "../utils/helper/ParsePinnedString";
import { pinnedString } from "../constants/PinnedString";

export const ClientContext = createContext();

export const ClientProvider = ({ children }) => {
  const pinnedObject = parsePinnedString(pinnedString);
  const [clientData, setClientData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [clientFilters, setClientFilters] = useState({
    location: "",
    NoOfProjects: [1, 500],
    type: "",
  });
  const [clearClientFilterTrigger, setClearClientFilterTrigger] =
    useState(false);
  const [isClientFilterApplied, setIsClientFilterApplied] = useState(false);
  const [currentState, setCurrentState] = useState(pinnedObject?.CLNT);

  const triggerClientClearFilters = () => {
    setClearClientFilterTrigger((prev) => !prev);
  };

  const fetchClientData = async (options = {}) => {
    const queryParams = new URLSearchParams();
    if (options.companyType)
      queryParams.append("companyType", options.companyType);
    if (options.minProjectsCount)
      queryParams.append("minProjectsCount", options.minProjectsCount);
    if (options.maxProjectsCount)
      queryParams.append("maxProjectsCount", options.maxProjectsCount);
    if (options.location) queryParams.append("location", options.location);
    if (currentState === "Recently Viewed")
      queryParams.append("recentlyViewed", true);

    const queryString = queryParams.toString();
    const url = `${BaseURL}/api/v1/company/${localStorage.getItem(
      "userid"
    )}/get-company-list${queryString ? `?${queryString}` : ""}`;
    setLoading(true);
    try {
      const response = await axios.get(url);
      setClientData(response.data.data);
    } catch (error) {
      console.error(error);
      setError(error.toString());
    } finally {
      setLoading(false);
    }
  };

  const contextValue = {
    clientData,
    loading,
    error,
    fetchClientData,
    isClientFilterApplied,
    setIsClientFilterApplied,
    clearClientFilterTrigger,
    clientFilters,
    setClientFilters,
    triggerClientClearFilters,
    setCurrentState,
    currentState,
  };

  return (
    <ClientContext.Provider value={contextValue}>
      {children}
    </ClientContext.Provider>
  );
};
