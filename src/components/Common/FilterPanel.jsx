import CancelIcon from "@mui/icons-material/Cancel";
import { Box, Drawer, Typography } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { DocumentContext } from "../../context/DocumentContext";
import CompanyFilters from "../Companies/CompanyFilters";
import DocumentFilters from "../Documents/DocumentFilters";
import AccYearSelector from "../FilterComponents/AccYearSelector";
import ActionButton from "../FilterComponents/ActionButton";
import PortfolioSelector from "../FilterComponents/PortfolioSelector";
import SliderInput from "../FilterComponents/SliderInput";
// import TitleSelector from "../FilterComponents/TitleSelector";
// import MonthSelector from "../FilterComponents/MonthSelector";
import { PortfolioContext } from "../../context/PortfolioContext";
import PortfolioFilters from "../Portfolios/PortfolioFilters";
import ProjectFilters from "../Projects/ProjectFilters";
import { ProjectContext } from "../../context/ProjectContext";
import { ClientContext } from "../../context/ClientContext";
import WorkbenchFilters from "../Reconciliations/WorkbenchFilters";
import { FilterListContext } from "../../context/FiltersListContext";

const styles = {
  drawerPaper: {
    "& .MuiDrawer-paper": {
      borderRadius: "20px 0px 0px 20px",
    },
  },
  label: {
    fontWeight: 500,
    color: "#404040",
    fontSize: "13px",
  },
  formControl: {
    m: 1,
    minWidth: 120,
    borderRadius: "20px",
  },
  select: {
    borderRadius: "20px",
    height: "30px",
    width: "240px",
    // marginLeft: "7px",
  },
  slider: {
    color: "#b9e4c9",
    "& .MuiSlider-thumb": {
      height: "14px",
      width: "14px",
      backgroundColor: "#FFFFFF",
      border: "2px solid #00A398",
      "&:focus, &:hover, &.Mui-active": {
        boxShadow: "inherit",
      },
    },
    "& .MuiSlider-track": {
      height: "16px",
      borderRadius: "4px",
      backgroundColor: "#00A398",
    },
    "& .MuiSlider-rail": {
      height: "16px",
      borderRadius: "10px",
      opacity: 0.5,
      backgroundColor: "#E4E4E4",
    },
  },
  valueBox: {
    borderRadius: "20px",
    border: "1px solid #E4E4E4",
    width: "84px",
    height: "30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#404040",
  },
  button: {
    width: "60px",
    height: "30px",
    borderRadius: "20px",
    textTransform: "capitalize",
    fontWeight: "500",
    fontSize: "13px",
    color: "white",
    marginRight: "8px",
  },
  title: {
    fontSize: "13px",
    fontWeight: "500",
    textTransform: "capitalize",
  },
  valueBoxStyle: { display: "flex", justifyContent: "space-between" },
};

const initialState = {
  company: "",
  portfolio: "",
  accYear: "",
  title: "",
  month: "",
  rndValue: [20, 37],
  totalExpense: [10, 87],
  nonRndHours: [0, 1000000],
  rndHours: [53, 524],
  uncertainHours: [11, 213],
  reconciledHours: [50, 150],
};

function FilterPanel({
  handleClose,
  open,
  page,
  documentType,
  onApplyFilters,
}) {
  const [filters, setFilters] = useState(initialState);
  const handleFilterChange = (field) => (event, newValue) => {
    const value = newValue ?? event.target.value;
    // console.log(`Changing ${field} to:`, value);
    setFilters((prev) => ({ ...prev, [field]: value }));
  };
  const { clientList } = useContext(FilterListContext);
  console.log("clientList", clientList);
  const {
    docFilterState,
    setDocFilterState,
    triggerClearFilters,
    setIsFilterApplied,
  } = useContext(DocumentContext);
  const {
    portfolioFilters,
    setPortfolioFilters,
    triggerPortfolioClearFilters,
    setIsPortfolioFilterApplied,
  } = useContext(PortfolioContext);
  const {
    fetchProjects,
    projectFilterState,
    setProjectFilterState,
    triggerProjectClearFilters,
    setIsProjectFilterApplied,
  } = useContext(ProjectContext);
  const {
    clientFilters,
    setClientFilters,
    setIsClientFilterApplied,
    triggerClientClearFilters,
  } = useContext(ClientContext);
  let documentOptions;
  useEffect(() => {
    const shouldFetchWithFilters =
      docFilterState.companyId.length > 0 ||
      docFilterState.projectId ||
      docFilterState.document;

    if (shouldFetchWithFilters) {
      documentOptions = {
        ...(docFilterState.companyId.length > 0 && {
          companyIds: docFilterState.companyId,
        }),
        ...(docFilterState.projectId && {
          relationId: docFilterState.projectId,
        }),
        ...(docFilterState.document && {
          documentType: docFilterState.document,
        }),
      };
    }
  }, [docFilterState]);

  let portfolioOptions;
  useEffect(() => {
    const shouldFetchWithFiltersPortfolio =
      portfolioFilters.companyId.length > 0;

    if (shouldFetchWithFiltersPortfolio) {
      portfolioOptions = {
        ...(portfolioFilters.companyId.length > 0 && {
          companyIds: portfolioFilters.companyId,
        }),
        ...(portfolioFilters.NoOfProjects && {
          minProjects: portfolioFilters.NoOfProjects[0],
        }),
        ...(portfolioFilters.NoOfProjects && {
          maxProjects: portfolioFilters.NoOfProjects[1],
        }),
      };
    }
  }, [portfolioFilters]);
  let projectsOptions;
  useEffect(() => {
    const shouldFetchWithFiltersProjects =
      projectFilterState.companyId.length > 0 ||
      projectFilterState.portfolioId.length > 0 ||
      projectFilterState.accountingYear.length > 0;

    if (shouldFetchWithFiltersProjects) {
      projectsOptions = {
        ...(projectFilterState.companyId.length > 0 && {
          companyId: projectFilterState.companyId,
        }),
        ...(projectFilterState.portfolioId.length > 0 && {
          portfolioId: projectFilterState.portfolioId,
        }),
        ...(projectFilterState.accountingYear.length > 0 && {
          accountingYear: projectFilterState.accountingYear,
        }),
      };
    }
  }, [projectFilterState]);

  let clientOptions;
  useEffect(() => {
    const shouldFetchWithFiltersClient =
      clientFilters.location || clientFilters.type;
    if (shouldFetchWithFiltersClient) {
      clientOptions = {
        ...(clientFilters.location && {
          location: clientFilters.location,
        }),
        ...(clientFilters.NoOfProjects && {
          minProjectsCount: clientFilters.NoOfProjects[0],
        }),
        ...(clientFilters.NoOfProjects && {
          maxProjectsCount: clientFilters.NoOfProjects[1],
        }),
        ...(clientFilters.type && {
          companyType: clientFilters.type,
        }),
      };
    }
  }, [clientFilters]);

  const clearFilters = () => {
    if (page === "document") {
      setDocFilterState({
        companyId: [],
        projectId: "",
        document: "",
        company: "",
        project: "",
      });
      onApplyFilters({});
      triggerClearFilters();
      setIsFilterApplied(false);
    }
    if (page === "portfolio") {
      setPortfolioFilters({
        companyId: [],
        NoOfProjects: [1, 500],
        company: "",
      });
      onApplyFilters({});
      triggerPortfolioClearFilters();
      setIsPortfolioFilterApplied(false);
    }
    if (page === "project") {
      setProjectFilterState({
        companyId: [],
        portfolioId: [],
        accountingYear: [],
        accYear: "",
        company: "",
        project: "",
      });
      onApplyFilters({});
      triggerProjectClearFilters();
      setIsProjectFilterApplied(false);
    }
    if (page === "company") {
      setClientFilters({
        type: "",
        NoOfProjects: [1, 500],
        location: "",
      });
      onApplyFilters({});
      triggerClientClearFilters();
      setIsClientFilterApplied(false);
    }
  };

  const applyFilters = () => {
    if (page === "document") {
      onApplyFilters(documentOptions);
    }
    if (page === "portfolio") {
      onApplyFilters(portfolioOptions);
    }
    if (page === "project") {
      onApplyFilters(projectsOptions);
    }
    if (page === "company") {
      onApplyFilters(clientOptions);
    }
    // handleClose();
  };
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={handleClose}
      sx={styles.drawerPaper}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #E4E4E4",
          px: 2,
          py: 1,
        }}
      >
        <Typography sx={styles.title}>
          {page === "company" ? "Client" : page} Filters
        </Typography>
        <CancelIcon
          sx={{
            color: "#9F9F9F",
            cursor: "pointer",
            "&: hover": { color: "#FD5707" },
          }}
          onClick={handleClose}
        />
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            p: 2,
          }}
        >
          {page === "project" && <ProjectFilters clientData={clientList} />}

          {page === "portfolio" && <PortfolioFilters clientData={clientList} />}
          {page === "document" && (
            <DocumentFilters
              documentClientData={clientList}
              documentType={documentType}
            />
          )}
          {page === "company" && <CompanyFilters />}
          {page === "workbench" && <WorkbenchFilters clientData={clientList} />}
          {/* {page === "timesheet" && (
            <>
              <SliderInput
                label="Non R&D Hours"
                min={0}
                max={1000000}
                value={filters.nonRndHours}
                onChange={handleFilterChange("nonRndHours")}
              />

              <SliderInput
                label="R&D Hours"
                min={0}
                max={1000}
                value={filters.rndHours}
                onChange={handleFilterChange("rndHours")}
              />

              <SliderInput
                label="Uncertain Hours"
                min={0}
                max={500}
                value={filters.uncertainHours}
                onChange={handleFilterChange("uncertainHours")}
              />

              <SliderInput
                label="Reconciled Hours"
                min={0}
                max={250}
                value={filters.reconciledHours}
                onChange={handleFilterChange("reconciledHours")}
              />
            </>
          )} */}
        </Box>

        <Box sx={{ ...styles.valueBoxStyle, p: 2 }}>
          <Box sx={{ flex: 1 }}>
            <ActionButton
              label="Clear"
              color="#FD5707"
              onClick={clearFilters}
            />
          </Box>
          <Box
            sx={{
              flex: 2,
              display: "flex",
              justifyContent: "flex-end",
              gap: "10px",
            }}
          >
            <ActionButton
              label="Cancel"
              color="#9F9F9F"
              onClick={handleClose}
            />

            <ActionButton
              label="Apply"
              color="#00A398"
              onClick={applyFilters}
            />
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
}

export default FilterPanel;
