import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import { BaseURL } from "../constants/Baseurl";

export const ClientContext = createContext();

export const ClientProvider = ({ children }) => {
  const [clientData, setClientData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [clientArray, setClientArray] = useState(null);

  const fetchClientData = async () => {
    const userId = localStorage.getItem("userid");
    setLoading(true);
    try {
      const response = await axios.get(
        `${BaseURL}/api/v1/company/${userId}/get-company-list`
      );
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
  };

  return (
    <ClientContext.Provider value={contextValue}>
      {children}
    </ClientContext.Provider>
  );
};
