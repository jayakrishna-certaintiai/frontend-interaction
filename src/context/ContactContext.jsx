import axios from "axios";
import React, { createContext, useState } from "react";
import { BaseURL } from "../constants/Baseurl";

export const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
  const [contactData, setContactData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [contactFilterState, setContactFilterState] = useState({
    companyId: [],
    title: [],
    company: "",
    titleName: "",
  });
  const [clearContactFilterCounter, setClearContactFilterCounter] =
    useState(0);

  const [clearContactFilterTrigger, setClearContactFilterTrigger] =
    useState(false);
  const [isContactFilterApplied, setIsContactFilterApplied] = useState(false);

  const triggerContactClearFilters = () => {
    setClearContactFilterCounter((prevCounter) => prevCounter + 1);
  };

  const fetchContactData = async (options = {}) => {
    const userId = localStorage.getItem("userid");
    const queryParams = new URLSearchParams();

    if (options.companyIds)
      queryParams.append("companyIds", JSON.stringify(options.companyIds));
    if (options.employeeTitles)
      queryParams.append(
        "employeeTitles",
        JSON.stringify(options.employeeTitles)
      );

    const queryString = queryParams.toString();
    const finalQueryString = queryString ? `${queryString}` : "";

    const url = `${BaseURL}/api/v1/contacts/${localStorage.getItem("userid")}/1/get-contacts?${finalQueryString}`;

    try {
      const response = await axios.get(url);
      setContactData(response.data.data);
      setLoading(false);
    } catch (error) {
      setError(error);
      setLoading(false);
    }
  };

  return (
    <ContactContext.Provider
      value={{
        contactData,
        fetchContactData,
        loading,
        error,
        contactFilterState,
        setClearContactFilterTrigger,
        setContactFilterState,
        setIsContactFilterApplied,
        clearContactFilterTrigger,
        isContactFilterApplied,
        triggerContactClearFilters,
        clearContactFilterCounter
      }}
    >
      {children}
    </ContactContext.Provider>
  );
};
