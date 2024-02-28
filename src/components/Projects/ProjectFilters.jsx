import { Box } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { ProjectContext } from "../../context/ProjectContext";
import AccYearSelector from "../FilterComponents/AccYearSelector";
import CompanySelector from "../FilterComponents/CompanySelector";
import PortfolioSelector from "../FilterComponents/PortfolioSelector";
import { PortfolioContext } from "../../context/PortfolioContext";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";

function ProjectFilters({ clientData }) {
  const {
    projectFilterState,
    setProjectFilterState,
    clearProjectFilterTrigger,
  } = useContext(ProjectContext);
  const [company, setCompany] = useState(projectFilterState.company);
  const [project, setProject] = useState(projectFilterState.project);
  const [accYear, setAccYear] = useState(projectFilterState.accYear);
  const [portfolioList, setPortfolioList] = useState([]);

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
        portfolioList?.find((proj) => proj?.name === project)?.portfolioId,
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

  const fetchPortfolioList = async () => {
    const userId = localStorage.getItem("userid");
    let url;
    if (projectFilterState.companyId.length > 0) {
      url = `${BaseURL}/api/v1/portfolios/${userId}/get-portfolios?companyIds=${JSON.stringify(
        projectFilterState.companyId
      )}`;
    } else {
      url = `${BaseURL}/api/v1/portfolios/${userId}/get-portfolios`;
    }

    try {
      const response = await axios.get(url);
      setPortfolioList(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPortfolioList();
  }, [projectFilterState.companyId]);

  useEffect(() => {
    if (clearProjectFilterTrigger) {
      setCompany("");
      setProject("");
      setAccYear("");
      setProjectFilterState({
        companyId: [],
        portfolioId: [],
        accountingYear: [],
        accYear: "",
        company: "",
        project: "",
      });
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
        clients={portfolioList}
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
