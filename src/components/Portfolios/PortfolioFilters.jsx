import { Box } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import CompanySelector from "../FilterComponents/CompanySelector";
import SliderInput from "../FilterComponents/SliderInput";
import { PortfolioContext } from "../../context/PortfolioContext";
import { ClientContext } from "../../context/ClientContext";

function PortfolioFilters() {
  const { portfolioFilters, setPortfolioFilters } =
    useContext(PortfolioContext);
  const { clientData } = useContext(ClientContext);
  const [company, setCompany] = useState("");
  useEffect(() => {
    setPortfolioFilters({
      ...portfolioFilters,
      companyId: clientData?.find((client) => client?.companyName === company)
        ?.companyId,
    });
  }, [company]);
  useEffect(() => {
    console.log("portfolioFilters", portfolioFilters);
  }, [portfolioFilters]);
  return (
    <Box>
      <CompanySelector
        clients={clientData}
        company={company}
        setCompany={setCompany}
      />
      <SliderInput
        label="No. Of Projects"
        min={0}
        max={10000}
        value={portfolioFilters?.NoOfProjects}
        onChange={(e) =>
          setPortfolioFilters({
            ...portfolioFilters,
            NoOfProjects: e.target.value,
          })
        }
      />
    </Box>
  );
}

export default PortfolioFilters;
