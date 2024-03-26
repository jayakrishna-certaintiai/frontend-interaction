import axios from "axios";
import React, { createContext, useState } from "react";
import { BaseURL } from "../constants/Baseurl";

export const FilterListContext = createContext();

export const FilterListProvider = ({ children }) => {
  const [timesheetList, setTimesheetList] = useState([]);
  const [clientList, setClientList] = useState([]);
  const [contactList, setContactList] = useState([]);
  const [userDetails, setUserDetails] = useState([]);
  const [userRolesList, setUserRolesList] = useState([]);
  const [loadingUserDetails, setLoadingUserDetails] = useState(true);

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

  const fetchUserDetails = async () => {
    if (localStorage.getItem("userid")) {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/users/${localStorage.getItem(
            "userid"
          )}/1/get-user-details?userIds=['${localStorage.getItem("userid")}']`
        );
        setUserDetails(response.data.data);
      } catch (error) {
        console.error(error);
      }
    }
  };

  const fetchUserRolesList = async () => {
    try {
      const response = await axios.get(
        `${BaseURL}/api/v1/users/settings/get-roles-list`
      );
      setUserRolesList(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const parentFunction = () => {
    fetchTimesheetList();
    fetchClientList();
    fetchContactList();
    fetchUserDetails();
    fetchUserRolesList();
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
        fetchUserDetails,
        userDetails,
        userRolesList,
        fetchUserRolesList,
        parentFunction,
      }}
    >
      {children}
    </FilterListContext.Provider>
  );
};
