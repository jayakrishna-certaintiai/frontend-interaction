import { Box, Paper } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import ActivityInfoboxTable from "../../components/Activity/ActivityInfoBoxTable";
import ActivityInfoHeader from "../../components/Activity/ActivityInfoHeader";
import MainPanelHeader from "../../components/Common/MainPanelHeader";
import SearchboxBody from "../../components/Common/SearchboxBody";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import { BaseURL } from "../../constants/Baseurl";

const arr = ["Interaction", "Event", "Task"];

const fieldMapping = {
  Field0: "interactionSubject",
  Field1: "interactionID",
  Field2: "companyId",
  Field3: "companyName",
};

const textStyle = {
  fontSize: "10px",
  fontWeight: "600",
};

const obj = {
  interactionID:
    "AAMkADk5Y2UxYTdjLWUxNzYtNDA3MS05Mzc4LWE1NzNmN2VhMzE1ZQBGAAAAAAADJMSc0UrESKAS1-u316dMBwBKjFfBgKliQpCbZy8yHgATAAAAAAEJAABKjFfBgKliQpCbZy8yHgATAACnd3HXAAA=",
  companyId: "Series([], Name: companyId, dtype: object)",
  interactionTo: "['mukesh.kumar@algo8.ai']",
  interactionFrom: "demo@algo8.ai",
  interactionTime: "2024-02-01T18:43:27.000Z",
  interactionCategory: "Followup",
  interactionActivityType: "Interactions",
  interactionSubject: "B&W Lilac IT-132",
  interactionDesc:
    "dear mukesh kumar,  \n  \n\nyour recent timesheet submission requires additional information to help us\nascertain r&d hours for your activity. for canada it would need to be sr&ed\nand the rest of the globe it would be r&d\n\nto help us meet sr&ed tax requirements, please reply to this email and share:\n\n  * brief description elaborating on the specific technical aspects of the activity\n  * any uncertainties or challenges encountered. explain how problem-solving, experimentation, or research was necessary to address the identified issues.\n\n **information required for**  \n  \ncategory| value  \n---|---  \ntimesheet period| april 1st - june 30th  \nproject description| b&w lilac it  \nproject task description| app and infra support  \ntimesheet efforts| 132  \n  \n  \n **please copy the table below and reply**  \n  \ntype of work| allocate hours| description of work done  \n---|---|---  \nr&d| |  \nroutine| |  \n  \n  \nthank you for your attention to this matter.  \n  \nregards,  \nsystem administrator  \n  \n\n",
  relatedTo: "Interactions",
  relationId: "relationID",
  status: "Active",
  statusTime: "2024-02-06T11:48:58.000Z",
  createdBy: "demo@algo8.ai",
  createdTime: "2024-02-06T11:48:58.000Z",
  modifiedBy: "demo@algo8.ai",
  modifiedTime: "2024-02-06T11:48:58.000Z",
  sysModTime: "2024-02-06T11:48:58.000Z",
};

function ActivityInfo() {
  const [selectedTab, setSelectedTab] = useState("Interaction");
  const [data, setData] = useState(null);
  const [ActivityData, setActivityData] = useState(null);
  const [InteractionData, setInteractionData] = useState(null);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);

  const handleSelectedItem = (selectedItemData) => {
    // console.log("Selected Item Data:", selectedItemData);
    setData(selectedItemData);
  };

  const handleSelectedTab = (tab) => {
    setSelectedTab(tab);
  };

  const contactId = data?.interactionID;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/interactions/001/1/get-interactions`
        );
        // console.log(response.data.data);
        setActivityData(response.data.data);

        if (contactId) {
          const response2 = await axios.get(
            `${BaseURL}/api/v1/interactions/001/1/get-interaction-detail/${contactId}`
          );
          console.log(response2.data.data);
          setInteractionData(response2.data.data);
        } else {
          console.error("interactionID not available in data object");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [contactId]);
  // console.log(contactId)
  // console.log(contactDetails, contactProjects, contactSalary)

  const handleSearch = (input) => {
    setSearch(input);
  };

  useEffect(() => {
    if (ActivityData) {
      const filteredData = ActivityData?.filter(
        (task) =>
          // task.projectManager.toLowerCase().includes(search.toLowerCase()) ||
          task?.interactionSubject
            ?.toLowerCase()
            ?.includes(search?.toLowerCase()) ||
          task?.interactionID?.toLowerCase()?.includes(search?.toLowerCase()) ||
          task?.companyName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          `${task?.firstName} ${task?.lastName}`
            ?.toLowerCase()
            ?.includes(search?.toLowerCase()) ||
          task?.companyId?.toString()?.includes(search)
        // Add more conditions as needed
      );
      setFilteredRows(filteredData);
    }
  }, [ActivityData, search]);

  return (
    <>
      <Box
        sx={{ display: "flex", width: "95%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            width: "23%",
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "hidden",
            // scrollbarWidth: "none",
            // msOverflowStyle: "none",
            // "&::-webkit-scrollbar": {
            //   display: "none",
            // },
          }}
        >
          <SearchboxHeader
            type={"All Activity"}
            data={filteredRows}
            onSearch={handleSearch}
          />
          <Box sx={{ overflowY: "auto" }}>
            <SearchboxBody
              data={filteredRows}
              fieldMapping={fieldMapping}
              onItemSelected={handleSelectedItem}
              page={"contact"}
            />
          </Box>
        </Paper>
        <Box sx={{ width: "77%", display: "flex", flexDirection: "column" }}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <ActivityInfoHeader head={data?.interactionSubject || "Uncertain Hours Reconciliation"} />
            <ActivityInfoboxTable data={data} />
          </Paper>
          <Box sx={{ display: "flex", gap: "20px", mb: 2 }}>
            <Paper elevation={3} sx={{ borderRadius: "20px", width: "100%" }}>
              <MainPanelHeader
                arr={arr}
                first={arr[0]}
                onSelectedChange={handleSelectedTab}
                page={"contact-details"}
              />
              {selectedTab === "Interaction" && (
                <div
                  style={{
                    maxHeight: "40vh",
                    overflowY: "scroll",
                    margin: "0px 10px",
                  }}
                >
                  {[1, 2, 3, 4].map((item, index) => {
                    return (
                      <div
                        key={item}
                        style={{
                          padding: "10px",
                          marginBottom: "10px",
                          borderRadius: "10px",
                          backgroundColor: index % 2 ? "#E5F7F5" : "#e4e4e4",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <div className="body-text">To : Adam Smith</div>
                          <div className="body-text">29/10/2023 12:45:34</div>
                        </div>
                        <div className="body-text">CC: Certainti.ai</div>
                        <div
                          className="body-text"
                          style={{ marginBottom: "10px" }}
                        >
                          Subject: Re: Lorem Ipsum Dolor Sit Amet
                        </div>
                        <div className="body-text">
                          Lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet lorem ipsum dolor sit amet
                          lorem ipsum dolor sit amet.
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Paper>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default ActivityInfo;
