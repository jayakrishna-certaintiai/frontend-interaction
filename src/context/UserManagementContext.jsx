import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { BaseURL } from "../constants/Baseurl";

export const UserManagementContext = createContext();

export const UserManagementProvider = ({ children }) => {
  const [userList, setUserList] = useState([]);

  const fetchUsers = async () => {
    if (localStorage.getItem("userid")) {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/users/${localStorage.getItem(
            "userid"
          )}/1/get-user-list`
        );
        setUserList(response.data.data);
      } catch (error) {
        console.error(error);
      }
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <UserManagementContext.Provider
      value={{
        fetchUsers,
        userList,
        setUserList,
      }}
    >
      {children}
    </UserManagementContext.Provider>
  );
};
