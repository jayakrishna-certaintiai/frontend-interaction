import React, { createContext, useState } from "react";
import { BaseURL } from "../constants/Baseurl";
import axios from "axios";

export const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [portfolios, setPortfolios] = useState([]);
  const [portfolioFilters, setPortfolioFilters] = useState({
    companyId: [],
    NoOfProjects: [1, 500],
    company: "",
  });
  const [clearPortfolioFilterTrigger, setClearPortfolioFilterTrigger] = useState(false);
  const [isPortfolioFilterApplied, setIsPortfolioFilterApplied] = useState(false);

  const triggerPortfolioClearFilters = () => {
    setClearPortfolioFilterTrigger((prev) => !prev);
  };

  const fetchPortfolios = async (options = {}) => {
    const userId = localStorage.getItem("userid");
    const queryParams = new URLSearchParams();
    if (options.companyIds)
      queryParams.append("companyIds", JSON.stringify(options.companyIds));
    if (options.minProjects)
      queryParams.append("minProjects", options.minProjects);
    if (options.maxProjects)
      queryParams.append("maxProjects", options.maxProjects);
    const queryString = queryParams.toString();
    const url = `${BaseURL}/api/v1/portfolios/${localStorage.getItem("userid")}/get-portfolios${
      queryString ? `?${queryString}` : ""
    }`;
    console.log(queryString);
    try {
      const response = await axios.get(url);
      setPortfolios(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        portfolioFilters,
        setPortfolioFilters,
        portfolios,
        fetchPortfolios,
        triggerPortfolioClearFilters,
        clearPortfolioFilterTrigger,
        isPortfolioFilterApplied,
        setIsPortfolioFilterApplied,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};
