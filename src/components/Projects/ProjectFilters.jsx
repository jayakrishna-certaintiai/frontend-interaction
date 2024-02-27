import { Box } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { ProjectContext } from "../../context/ProjectContext";
import AccYearSelector from "../FilterComponents/AccYearSelector";
import CompanySelector from "../FilterComponents/CompanySelector";
import PortfolioSelector from "../FilterComponents/PortfolioSelector";
import { PortfolioContext } from "../../context/PortfolioContext";

function ProjectFilters({ clientData }) {
  const {
    projectFilterState,
    setProjectFilterState,
    clearProjectFilterTrigger,
  } = useContext(ProjectContext);
  const { portfolios, fetchPortfolios } = useContext(PortfolioContext);
  const [company, setCompany] = useState(projectFilterState.company);
  const [project, setProject] = useState(projectFilterState.project);
  const [accYear, setAccYear] = useState(projectFilterState.accYear);

  useEffect(() => {
    setProjectFilterState({
      ...projectFilterState,
      companyId: [
        clientData?.find((client) => client?.companyName === company)
          ?.companyId,
      ],
      company: company,
    });
  }, [company]);

  useEffect(() => {
    setProjectFilterState({
      ...projectFilterState,
      portfolioId: [
        portfolios?.find((proj) => proj?.name === project)?.portfolioId,
      ],
      project: project,
    });
  }, [project]);

  useEffect(() => {
    setProjectFilterState({
      ...projectFilterState,
      accountingYear: accYear === "" ? [] : [accYear],
      accYear: accYear,
    });
  }, [accYear]);

  useEffect(() => {
    console.log(projectFilterState);
  }, [projectFilterState]);

  useEffect(() => {
    // const shouldFetchWithFiltersPortfolio =
    //   projectFilterState.companyId.length > 0;
    // if (shouldFetchWithFiltersPortfolio) {
    //   fetchPortfolios({ companyIds: projectFilterState.companyId });
    // } else {
    //   fetchPortfolios();
    // }
    fetchPortfolios();
  }, []);

  useEffect(() => {
    if (clearProjectFilterTrigger) {
      setCompany("");
      setProject("");
      setAccYear("");
    }
  }, [clearProjectFilterTrigger]);

  return (
    <Box>
      <CompanySelector
        clients={clientData}
        company={company}
        setCompany={setCompany}
      />
      <PortfolioSelector
        clients={portfolios}
        project={project}
        setProject={setProject}
      />
      <AccYearSelector
        accountingYear={accYear}
        setAccountingYear={setAccYear}
      />
    </Box>
  );
}

export default ProjectFilters;
