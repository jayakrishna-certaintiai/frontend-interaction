import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { BaseURL } from '../constants/Baseurl';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifData, setNotifData] = useState(null);
  const [isNotificationVisible, setNotificationVisible] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BaseURL}/api/v1/home/003/welcome-alerts`);
        setNotifData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const hideNotification = () => {
    setNotificationVisible(false);
  };

  const showNotification = () => {
    setNotificationVisible(true);
  };

  const contextValue = {
    notifData,
    isNotificationVisible,
    hideNotification,
    showNotification
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
    </NotificationContext.Provider>
  );
};
