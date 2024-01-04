import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { BaseURL } from '../constants/Baseurl';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifData, setNotifData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BaseURL}/api/v1/home/002/welcome-alerts`);
        setNotifData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <NotificationContext.Provider value={{ notifData }}>
      {children}
    </NotificationContext.Provider>
  );
};
