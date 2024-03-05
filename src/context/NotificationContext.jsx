import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { BaseURL } from "../constants/Baseurl";
import { AuthContext } from "./AuthProvider";

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifData, setNotifData] = useState(null);
  const [isNotificationVisible, setNotificationVisible] = useState(true);
  const { clientIds } = useContext(AuthContext);
  const [alerts, setAlerts] = useState([]);
  const [currentPage, setCurrentPage] = useState(null);
  const [currentRelationId, setCurrentRelationId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/home/002/welcome-alerts`
        );
        setNotifData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const updateAlertCriteria = (page, relationId) => {
    setCurrentPage(page);
    setCurrentRelationId(relationId);
  };

  const getAndSetAlerts = async () => {
    try {
      const results = await axios.get(
        `${BaseURL}/api/v1/alerts/${localStorage.getItem(
          "userid"
        )}/0ads/get-alerts`
      );
      setAlerts(results.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAndSetAlerts();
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
    showNotification,
    alerts,
    updateAlertCriteria,
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
    </NotificationContext.Provider>
  );
};
