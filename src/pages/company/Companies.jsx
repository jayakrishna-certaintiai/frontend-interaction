import { Box, Paper } from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import BarChart from "../../components/Common/BarChart";
import CompanyTableStack from "../../components/Companies/CompanyTableStack";
import { BaseURL } from "../../constants/Baseurl";
import { AuthContext, useAuthContext } from "../../context/AuthProvider";
import { ClientContext } from "../../context/ClientContext";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import { updateTimeDifference } from "../../utils/helper/UpdateTimeDifference";
import toast, { Toaster } from "react-hot-toast";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { pinnedObject } from "../../constants/PinnedString";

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
    setCurrentState
  } = useContext(ClientContext);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  useEffect(() => {
    const shouldFetchWithFiltersClient =
      clientFilters.location || clientFilters.type;
    if (shouldFetchWithFiltersClient) {
      let clientOptions = {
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
      fetchClientData(clientOptions);
    } else {
      fetchClientData();
    }
  }, []);

  const fetchRecentlyViewedClientList = async () => {
    try {
      const response = await axios.get(
        `${BaseURL}/api/v1/recently-viewed/${localStorage.getItem(
          "userid"
        )}/get-recently-viewed?recentlyViewedFilters=company`
      );
      setRecentlyViewed(response.data.data);
      console.log("recentlyViewed:", response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchData = async () => {
    try {
      const response1 = await axios.get(
        `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/${
          authState?.userInfo?.companyId
        }/get-company-kpi`
      );
      // console.log(response1.data.data)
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
      pinnedObject?.CLNT === "RV" ? "Recently Viewed" : "All Clients"
    );
  }, []);

  useEffect(() => {
    fetchRecentlyViewedClientList();
  }, [currentState]);

  useEffect(() => {
    const timeDifference = updateTimeDifference(data, "createdTime");
    setLatestUpdateTime(timeDifference);
  }, [data]);

  const appliedFilters = {
    Type: clientFilters.type,
    MinimumProjects: clientFilters.NoOfProjects[0],
    MaximumProjects: clientFilters.NoOfProjects[1],
    BillingAddress: clientFilters.location,
  };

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
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"R&D Expense Cumulated (% of Total Expense)"}
            data={percentageRnd}
            categories={companyData1}
            customLabel={customLabel1}
            dataType={"percentage"}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Uncertain Hours by Company"}
            data={uncertainHrs}
            categories={companyData2}
            customLabel={customLabel3}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Uncertain Hours by Timesheet"}
            data={totalUncertainHrs}
            categories={timesheets}
            customLabel={customLabel3}
          />
        </Paper>
      </Box>
      {useHasAccessToFeature("F005", "P000000008") && (
        <Paper
          sx={{ width: "98%", mx: "auto", mt: 2, borderRadius: "25px", mb: 3 }}
        >
          <CompanyTableStack
            data={currentState === "All Clients" ? clientData : recentlyViewed}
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
