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
      // Determine the API endpoint based on the presence of page and relation ID
      const fetchAlerts = clientIds?.map((clientId) => {
        let endpoint = `${BaseURL}/api/v1/alerts/${localStorage.getItem(
          "userid"
        )}/${clientId}`;
        if (currentPage && currentRelationId) {
          // endpoint += `/get-alerts-with-filters?relatedTo=${currentPage}&relationId=${currentRelationId}`;
          endpoint += `/get-alerts`;
        } else {
          endpoint += `/get-alerts`;
        }
        return axios.get(endpoint);
      });

      const results = await Promise.all(fetchAlerts);
      const allAlerts = results?.flatMap((result) => result.data.data);
      setAlerts(allAlerts);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAndSetAlerts();
  }, [clientIds, currentPage, currentRelationId]);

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
