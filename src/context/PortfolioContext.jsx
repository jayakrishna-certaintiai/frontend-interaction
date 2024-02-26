import React, { createContext, useState } from "react";

export const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [portfolioFilters, setPortfolioFilters] = useState({
    companyId: "",
    NoOfProjects: [1, 10],
  });

  return (
    <PortfolioContext.Provider
      value={{ portfolioFilters, setPortfolioFilters }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};
