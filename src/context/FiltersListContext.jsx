import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import { BaseURL } from "../constants/Baseurl";

export const FilterListContext = createContext();

export const FilterListProvider = ({ children }) => {
  const [timesheetList, setTimesheetList] = useState([]);
  const [clientList, setClientList] = useState([]);
  const [contactList, setContactList] = useState([]);
  const userId = localStorage.getItem("userid");

  const fetchTimesheetList = async () => {
    try {
      const response = await axios.get(
        `${BaseURL}/api/v1/timesheets/${userId}/1/timesheet-logs`
      );
      setTimesheetList(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchClientList = async () => {
    try {
      const response = await axios.get(
        `${BaseURL}/api/v1/company/${userId}/get-company-list`
      );
      setClientList(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchContactList = async () => {
    try {
      const response = await axios.get(
        `${BaseURL}/api/v1/contacts/${userId}/1/get-contacts`
      );
      setContactList(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const parentFunction = () => {
    fetchTimesheetList();
    fetchClientList();
    fetchContactList();
  };

  return (
    <FilterListContext.Provider
      value={{
        fetchTimesheetList,
        timesheetList,
        fetchClientList,
        clientList,
        fetchContactList,
        contactList,
        parentFunction,
      }}
    >
      {children}
    </FilterListContext.Provider>
  );
};
