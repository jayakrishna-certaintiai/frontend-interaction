import { Box, Paper } from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import BarChart from "../../components/Common/BarChart";
import CompanyTableStack from "../../components/Companies/CompanyTableStack";
import usePinnedData from "../../components/CustomHooks/usePinnedData";
import { BaseURL } from "../../constants/Baseurl";
import { useAuthContext } from "../../context/AuthProvider";
import { ClientContext } from "../../context/ClientContext";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { updateTimeDifference } from "../../utils/helper/UpdateTimeDifference";
import { Authorization_header } from "../../utils/helper/Constant";

const chartPaperStyle = {
  p: 1,
  flex: 1,
  borderRadius: "20px",
  height: "300px",
  boxShadow: "0px 3px 6px #0000001F",
};

const layoutBoxStyle = {
  width: "98%",
  mx: "auto",
  display: "flex",
  mt: 2,
  gap: "20px",
};



function Companies() {
  const { pinnedObject } = usePinnedData();
  const [data, setData] = useState(null);
  const [uncertainHrs, setUncertainHrs] = useState(null);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  const { authState } = useAuthContext();
  const [companyData1, setCompanyData1] = useState(null);
  const [percentageRnd, setPercentageRnd] = useState(null);
  const [timesheets, setTimesheets] = useState(null);
  const [totalUncertainHrs, setTotalUncertainHrs] = useState(null);
  const [companyData2, setCompanyData2] = useState(null);
  const {
    clientFilters,
    setIsClientFilterApplied,
    fetchClientData,
    clientData,
    currentState,
    setCurrentState,
    loading
  } = useContext(ClientContext);

  useEffect(() => {
    const shouldFetchWithFiltersClient =
      clientFilters.billingCountry.length > 0;
    if (shouldFetchWithFiltersClient) {
      let clientOptions = {
        ...(clientFilters.billingCountry && {
          billingCountry: clientFilters.billingCountry,
        }),
        ...(clientFilters.projectsCount && {
          minProjectsCount: clientFilters.projectsCount[0],
        }),
        ...(clientFilters.projectsCount && {
          maxProjectsCount: clientFilters.projectsCount[1],
        }),
        ...(clientFilters.type && {
          companyType: clientFilters.type,
        }),
      };
      fetchClientData(clientOptions);
    } else {
      fetchClientData();
    }
  }, [currentState, Authorization_header]);

  const fetchData = async () => {
    try {
      const response1 = await axios.get(
        `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/${authState?.userInfo?.companyId
        }/get-company-kpi`, Authorization_header()
      );

      setCompanyData1(response1.data.data?.kpi1?.companyName);
      setPercentageRnd(response1.data.data?.kpi1?.percentageRnD);
      setCompanyData2(response1.data.data?.kpi2?.companyName);
      setUncertainHrs(response1.data.data?.kpi2?.uncertainHours);
      setTimesheets(response1.data.data?.kpi3?.timesheets);
      setTotalUncertainHrs(response1.data.data?.kpi3?.totalUncertainHours);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
    setCurrentState(
      // (pinnedObject && pinnedObject?.CLNT === "RV" ? "Recently Viewed" : "All Accounts")
      (pinnedObject) => {
        if (pinnedObject && pinnedObject?.CLNT && pinnedObject?.CLNT === "RV") {
          return "Recently Viewed";
        } else {
          return "All Accounts";
        }
      }
    );
  }, [Authorization_header]);

  useEffect(() => {
    const timeDifference = updateTimeDifference(data, "createdTime");
    setLatestUpdateTime(timeDifference);
  }, [data]);


  const appliedFilters = {};

  if (clientFilters?.projectsCount !== undefined && clientFilters.projectsCount[0] > 0) {
    appliedFilters.MinimumProjects = clientFilters.projectsCount[0];
  }
  
  if (clientFilters?.projectsCount !== undefined && clientFilters.projectsCount[1] < 100000) {
    appliedFilters.MaximumProjects = clientFilters.projectsCount[1];
  }
  
  if (clientFilters?.billingCountry) {
    appliedFilters.BillingAddress = clientFilters.billingCountry;
  }
  if (clientFilters?.sortField) {
    appliedFilters.SortField = clientFilters.sortField;
  }
  if (clientFilters?.sortOrder) {
    appliedFilters.SortOrder = clientFilters.sortOrder;
  }
  
  if (clientFilters?.totalProjectCost !== undefined && clientFilters.totalProjectCost[0] > 0) {
    appliedFilters.MinimumTotalProjectCost = clientFilters.totalProjectCost[0];
  }
  
  if (clientFilters?.totalProjectCost !== undefined && clientFilters.totalProjectCost[1] < 100000) {
    appliedFilters.MaximimTotalProjectCost = clientFilters.totalProjectCost[1];
  }
  
  if (clientFilters?.totalRnDCost !== undefined && clientFilters.totalRnDCost[0] > 0) {
    appliedFilters.MinimumTotalRnDCost = clientFilters.totalRnDCost[0];
  }
  
  if (clientFilters?.totalRnDCost !== undefined && clientFilters.totalRnDCost[1] < 100000) {
    appliedFilters.MaximumTotalRnDCost = clientFilters.totalRnDCost[1];
  }
  

  const applyFiltersAndFetch = (filters) => {
    if (areFiltersApplied(appliedFilters)) {
      fetchClientData(filters);
      setIsClientFilterApplied(true);
    } else {
      toast.error("Please select at least one filter.");
    }
  };

  const customLabel1 = {
    rotation: 0,
    format: "{text}%",
    overflow: "justify",
  };
  const customLabel3 = {
    rotation: 0,
    format: "{text}",
    overflow: "justify",
  };

  return (
    <div>
      {useHasAccessToFeature("F005", "P000000008") && (
        <Paper
          sx={{ width: "98.5%", mx: "auto", mt: 1, borderRadius: "25px", mb: 3, height: "100%" }}
        >
          <CompanyTableStack
            loading={loading}
            data={clientData}
            getData={fetchClientData}
            latestUpdateTime={latestUpdateTime}
            onApplyFilters={applyFiltersAndFetch}
            appliedFilters={appliedFilters}
          />
        </Paper>
      )}
      <Toaster />
    </div>
  );
}

export default Companies;
