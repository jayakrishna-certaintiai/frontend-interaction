import React, { useState, useEffect, useContext } from "react";
import { Paper, Box } from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import CompanySearchboxBody from "../../components/Companies/CompanySearchboxBody";
import InfoboxHeader from "../../components/Common/InfoboxHeader";
import CompanyInfoboxTable from "../../components/Companies/CompanyInfoboxTable";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import SidePanelHeader from "../../components/Common/SidePanelHeader";
import Highlights from "../../components/CompanyDetails/Highlights";
import CompanyDetails from "../../components/CompanyDetails/CompanyDetails";
import CompanyContacts from "../../components/CompanyDetails/CompanyContacts";
import CompanyProjects from "../../components/CompanyDetails/CompanyProjects";
// import CompanyWorkflows from "../../components/CompanyDetails/CompanyWorkflows";
// import Documents from "../../components/Projects/Documents";
// import CompanyUsers from "../../components/CompanyDetails/CompanyUsers";
// import Configuration from "../../components/CompanyDetails/Configuration";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import ComingSoonTab from "../../components/Common/ComingSoonTab";
import { updateTimeDiff, updateTimeDifference } from "../../utils/helper/UpdateTimeDifference";
import { AuthContext } from "../../context/AuthProvider";

const arr = [
  "Highlights",
  "Details",
  "Contacts",
  "Projects",
  "Workflows",
  "Documents",
  "Users",
  "Configuration",
];

const fieldMapping = {
  Field0: "companyName",
  Field1: "billingAddress",
  Field2: "primaryContact",
};

function CompanyInfo() {
  const [selectedTab, setSelectedTab] = useState("Highlights");
  const [data, setData] = useState(null);
  const [companyData, setCompanyData] = useState(null);
  const [companyDetails, setCompanyDetails] = useState(null);
  const [companyContacts, setCompanyContacts] = useState(null);
  const [companyProjects, setCompanyProjects] = useState(null);
  const [companyHighlights, setCompanyHighlights] = useState(null);
  const [totalBudget, setTotalBudget] = useState(null);
  const [totalExpense, setTotalExpense] = useState(null);
  const [rndExpense, setRndExpense] = useState(null);
  const [date, setDate] = useState(null);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  const { authState } = useContext(AuthContext);

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  const handleSelectedItem = (selectedItemData) => {
    // console.log("Selected Item Data:", selectedItemData);
    setData(selectedItemData);
  };
  const companyId = data?.companyId;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/company/${authState?.userInfo?.userId}/get-company-list`
        );
        // console.log(response.data.data);
        setCompanyData(response.data.data);

        // console.log("companyId: " , companyId);
        if (companyId) {
          const response1 = await axios.get(
            `${BaseURL}/api/v1/company/${authState?.userInfo?.userId}/${companyId}/get-company-details`
          );
          setCompanyDetails(response1.data.data);

          const response2 = await axios.get(
            `${BaseURL}/api/v1/company/${authState?.userInfo?.userId}/${companyId}/get-contacts-by-company`
          );
          setCompanyContacts(response2.data.data);

          const response3 = await axios.get(
            `${BaseURL}/api/v1/company/${authState?.userInfo?.userId}/${companyId}/get-projects-by-company`
          );
          setCompanyProjects(response3.data.data);

          const response4 = await axios.get(
            `${BaseURL}/api/v1/company/${authState?.userInfo?.userId}/${companyId}/get-highlights`
          );
          console.log(response4.data.data);
          setCompanyHighlights(response4.data.data);

          if (response4.data.data && response4.data.data.kpi) {
            setTotalBudget(
              response4.data.data?.kpi?.map((item) => item?.totalBudget)
            );
            setTotalExpense(
              response4.data.data?.kpi?.map((item) => item?.totalExpense)
            );
            setRndExpense(
              response4.data.data?.kpi?.map(
                (item) => item?.rndExpenseCumulative
              )
            );
            setDate(
              response4.data.data.kpi.map(
                (item) => `${item.month}/${item.year}`
              )
            );
          }
        } else {
          console.error("companyId not available in data object");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [companyId]);

  const processData = (dates, totalBudgets, totalExpenses, rndExpenses) => {
    // Step 1: Combine the arrays into a single array of objects
    const combinedArray = dates?.map((date, index) => ({
      date: date,
      totalBudget: totalBudgets[index],
      totalExpense: totalExpenses[index],
      rndExpense: rndExpenses[index],
    }));

    // Step 2: Convert the date strings into Date objects for sorting
    combinedArray?.forEach((item) => {
      const [month, year] = item?.date?.split("/");
      item.sortableDate = new Date(year, month - 1);
    });

    // Step 3: Sort the combined array based on the sortableDate
    combinedArray?.sort((a, b) => a?.sortableDate - b?.sortableDate);

    // Step 4: Separate the combined array back into individual arrays
    const sortedDates = combinedArray?.map(
      (item) =>
        `${
          item?.sortableDate?.getMonth() + 1
        }/${item?.sortableDate?.getFullYear()}`
    );
    const sortedTotalBudgets = combinedArray?.map((item) => item?.totalBudget);
    const sortedTotalExpenses = combinedArray?.map(
      (item) => item?.totalExpense
    );
    const sortedRndExpenses = combinedArray?.map((item) => item?.rndExpense);

    return {
      sortedDates,
      sortedTotalBudgets,
      sortedTotalExpenses,
      sortedRndExpenses,
    };
  };

  // Call the function with the arrays
  const sortedData = processData(date, totalBudget, totalExpense, rndExpense);

  const handleSearch = (input) => {
    setSearch(input);
    console.log(search);
  };

  useEffect(() => {
    if (companyData) {
      const filteredData = companyData?.filter(
        (task) =>
          // task.projectManager.toLowerCase().includes(search.toLowerCase()) ||
          task?.billingCity?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.primaryContact?.toLowerCase()?.includes(search?.toLowerCase())
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
    }
  }, [companyData, search]);

  useEffect(() => {
    const timeDifference = updateTimeDifference(companyData, "createdTime");
    setLatestUpdateTime(timeDifference);
  }, [companyData]);

  useEffect(() => {
    const timeDifference = updateTimeDiff(companyDetails?.createdTime);
    setLatestUpdateTime(timeDifference);
  }, [companyDetails]);

  return (
    <>
      <Box
        sx={{ display: "flex", width: "98%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          sx={{
            display: "flex",
            width:"23%",
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "hidden",
            boxShadow: "0px 3px 6px #0000001F",
          }}
        >
          <SearchboxHeader
            type={"All Clients"}
            onSearch={handleSearch}
            data={filteredRows}
            latestUpdateTime={latestUpdateTime}
            items={["All Clients", "Recently Viewed"]}
          />
          <Box sx={{ overflowY: "auto" }}>
            <CompanySearchboxBody
              data={filteredRows}
              fieldMapping={fieldMapping}
              onItemSelected={handleSelectedItem}
            />
          </Box>
        </Paper>
        <Box sx={{ width:"77%", display: "flex", flexDirection: "column" }}>
          <Paper
            sx={{
              borderRadius: "20px",
              boxShadow: "0px 3px 6px #0000001F",
              mb: 3,
            }}
          >
            <InfoboxHeader head={data?.companyName} page={"companies"} />
            <CompanyInfoboxTable info={data} />
          </Paper>
          <Box sx={{ display: "flex", gap: "20px" }}>
            <Paper
              sx={{
                borderRadius: "20px",
                width:"66%",
                boxShadow: "0px 3px 6px #0000001F",
              }}
            >
              <MainPanelHeader
                arr={arr}
                first={arr[0]}
                onSelectedChange={handleSelectedTab}
              />
              {selectedTab === "Highlights" && (
                <Highlights
                  data={companyHighlights}
                  totalBudget={sortedData?.sortedTotalBudgets}
                  totalExpense={sortedData?.sortedTotalExpenses}
                  rndExpense={sortedData?.sortedRndExpenses}
                  date={sortedData?.sortedDates} 
                />
              )}
              {selectedTab === "Details" && (
                <CompanyDetails data={companyDetails} latestUpdateTime={latestUpdateTime}/>
              )}
              {selectedTab === "Contacts" && (
                <CompanyContacts data={companyContacts} />
              )}
              {selectedTab === "Projects" && (
                <CompanyProjects data={companyProjects} />
              )}
              {selectedTab === "Workflows" && <ComingSoonTab />}
              {selectedTab === "Documents" && <ComingSoonTab />}
              {selectedTab === "Users" && <ComingSoonTab />}
              {selectedTab === "Configuration" && <ComingSoonTab />}
              {/* {selectedTab === "Workflows" && <CompanyWorkflows />} */}
              {/* {selectedTab === "Documents" && <Documents />} */}
              {/* {selectedTab === "Users" && <CompanyUsers />}
              {selectedTab === "Configuration" && <Configuration />} */}
            </Paper>
            <Paper
              sx={{
                borderRadius: "20px",
                width:"34%",
                height: "70vh",
                boxShadow: "0px 3px 6px #0000001F",
              }}
            >
              <SidePanelHeader />
              <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1 }}></Box>
            </Paper>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default CompanyInfo;
