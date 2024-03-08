import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import { BaseURL } from "../constants/Baseurl";

export const ClientContext = createContext();

export const ClientProvider = ({ children }) => {
  const [clientData, setClientData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [clientArray, setClientArray] = useState(null);
  const [clientFilters, setClientFilters] = useState({
    location: "",
    NoOfProjects: [1, 500],
    type: "",
  });
  const [clearClientFilterTrigger, setClearClientFilterTrigger] =
    useState(false);
  const [isClientFilterApplied, setIsClientFilterApplied] = useState(false);
  const [currentState, setCurrentState] = useState("All Clients");

  const triggerClientClearFilters = () => {
    setClearClientFilterTrigger((prev) => !prev);
  };

  const fetchClientData = async (options = {}) => {
    const userId = localStorage.getItem("userid");
    const queryParams = new URLSearchParams();
    if (options.companyType)
      queryParams.append("companyType", options.companyType);
    if (options.minProjectsCount)
      queryParams.append("minProjectsCount", options.minProjectsCount);
    if (options.maxProjectsCount)
      queryParams.append("maxProjectsCount", options.maxProjectsCount);
    if (options.location) queryParams.append("location", options.location);
    const queryString = queryParams.toString();
    const url = `${BaseURL}/api/v1/company/${userId}/get-company-list${
      queryString ? `?${queryString}` : ""
    }`;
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

  useEffect(() => {
    const userId = localStorage.getItem("userid");
    if (!userId) {
      console.error("User ID not found.");
      setError("User ID not found.");
      setLoading(false);
      return;
    }

    fetchClientData();
  }, []);

  useEffect(() => {
    setClientArray(clientData.map((item) => item?.companyName));
  }, [clientData]);

  const contextValue = {
    clientData,
    clientArray,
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
    currentState
  };

  return (
    <ClientContext.Provider value={contextValue}>
      {children}
    </ClientContext.Provider>
  );
};
