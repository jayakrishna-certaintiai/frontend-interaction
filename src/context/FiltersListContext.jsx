import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import { BaseURL } from "../constants/Baseurl";

export const FilterListContext = createContext();

export const FilterListProvider = ({ children }) => {
  const [timesheetList, setTimesheetList] = useState([]);
  const [clientList, setClientList] = useState([]);
  const [contactList, setContactList] = useState([]);

  const fetchTimesheetList = async () => {
    if (localStorage.getItem("userid")) {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/timesheets/${localStorage.getItem(
            "userid"
          )}/1/timesheet-logs`
        );
        setTimesheetList(response.data.data);
      } catch (error) {
        console.error(error);
      }
    }
  };

  const fetchClientList = async () => {
    if (localStorage.getItem("userid")) {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/company/${localStorage.getItem(
            "userid"
          )}/get-company-list`
        );
        setClientList(response.data.data);
      } catch (error) {
        console.error(error);
      }
    }
  };

  const fetchContactList = async () => {
    if (localStorage.getItem("userid")) {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/contacts/${localStorage.getItem(
            "userid"
          )}/1/get-contacts`
        );
        setContactList(response.data.data);
      } catch (error) {
        console.error(error);
      }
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
