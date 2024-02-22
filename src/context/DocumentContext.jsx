import React, { createContext, useState } from 'react';
import axios from 'axios';
import { BaseURL } from '../constants/Baseurl';

export const DocumentContext = createContext();

export const DocumentProvider = ({ children }) => {
  const [documents, setDocuments] = useState([]);

  const fetchDocuments = async (options = {}) => {
    const userId = localStorage.getItem("userid"); 
    const queryParams = new URLSearchParams();
console.log("test:", options.relatedTo, options.relationId)
    if (options.companyIds) queryParams.append("companyIds", JSON.stringify(options.companyIds));
    if (options.documentId) queryParams.append("documentId", options.documentId);
    if (options.relatedTo) queryParams.append("relatedTo", options.relatedTo);
    if (options.relationId) queryParams.append("relationId", options.relationId);

    const queryString = queryParams.toString();
    const url = `${BaseURL}/api/v1/documents/${userId}/get-docs${queryString ? `?${queryString}` : ''}`;
console.log("url", url)
    try {
      const response = await axios.get(url);
      setDocuments(response.data.data);
    } catch (error) {
      console.error("Failed to fetch documents:", error);
    }
  };

  return (
    <DocumentContext.Provider value={{ documents, fetchDocuments }}>
      {children}
    </DocumentContext.Provider>
  );
};
