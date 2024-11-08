import { CircularProgress, Table, TableContainer, Box, Drawer, Badge, Button } from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { BaseURL } from "../../constants/Baseurl";
import { FilterListContext } from "../../context/FiltersListContext";
import { ProjectContext } from "../../context/ProjectContext";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import CustomPagination from "../Common/CustomPagination";
import TableHeader from "../Common/TableHeader";
import TableIntro from "../Common/TableIntro";
import usePinnedData from "../CustomHooks/usePinnedData";
import ProjectModal from "./ProjectModal";
import ProjectsTableBody from "./ProjectsTableBody";
import { Authorization_header } from "../../utils/helper/Constant";
import SpocModalForm from "../Common/SpocModalForm";
import ProjectsAddModal from "./ProjectsAddModal";
import SheetsListing from "../Common/SheetsListing";
import { SheetsContext } from "../../context/SheetsContext";
import { HiFilter } from "react-icons/hi";
import ProjectsFilters from "./ProjectsFilters";

const tableData = {
  columns: [
    "Project ID",
    "Project Name",
    "Account",
    "Fiscal Year",
    "SPOC Name",
    "SPOC Email",
    // "Project Status",
    "Project Cost - FTE",
    "Project Cost - Sub-Con",
    "Project Cost - Total",
    // "Projet Hours - FTE",
    // "Project Hours - Sub-Con",
    "Project Hours - Total",
    "R&D Percent - Potential",
    // "R&D Percent - Adjustment",
    // "R&D Percent - Final",
    "QRE - FTE",
    "QRE - Sub-Con",
    "QRE - Total",
    "R&D Credits",
    "Data Gathering",
    "Pending Data",
    "Timesheet Status",
    "Cost Status - Employee",
    "Cost Status - Sub-Con",
    "Survey - Status",
    "Survey - Sent Date",
    "Survey - Last Follow up Date",
    "Survey - Response Date",
    "Survey - Reponse",
    "Technical Interview Status",
    "Technical Summary Status",
    "Financial summary Status",
    "Claims Form Status",
    "Final Review Status",
    "Notes",
    "Last Updated Date",
    "Last Updated By",
    "Project Identifer",
  ],
};

const styles = {
  uploadButtonStyle: {
    borderRadius: "20px",
    textTransform: "capitalize",
    backgroundColor: "#00A398",
    "&:hover": { backgroundColor: "#00A398" },
  },
  buttonStyle: {
    mr: 1,
    borderRadius: "20px",
    textTransform: "capitalize",
    backgroundColor: "#9F9F9F",
    "&:hover": { backgroundColor: "#9F9F9F" },
  }, iconStyle: { fontSize: "20px", color: "#9F9F9F" },
  newCompanyButtonStyle: {
    textTransform: "capitalize",
    borderRadius: "20px",
    backgroundColor: "#00A398",
    mr: 2,
    mb: "-5%",
    "&:hover": {
      backgroundColor: "#00A398",
    },
  },
}

const styleConstants = {
  filterDownloadStyle: {
    color: "white",
    borderRadius: "50%",
    backgroundColor: "#00A398",
    fontSize: "28px",
    padding: "5px",
    marginRight: "16px",
    cursor: "pointer",
  },
  tableContainerStyle: {
    borderLeft: "1px solid #E4E4E4",
  },
  overlay: {
  },
  containerDimmed: {
  },
};

let editFields = [];
function ProjectsTableStack({ onApplyFilters,
  page,
  documentType = "",
  data,
  latestUpdateTime,
  getSelectedTab,
  projectsSheets }) {
  const {
    projects,
    projectId,
    fetchProjects,
    projectFilterState,
    setCurrentState,
    currentState,
    loading,
  } = useContext(ProjectContext);
  const [currentPageProjects, setCurrentPageProjects] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const { pinnedObject } = usePinnedData();
  const { fetchUserDetails } = useContext(FilterListContext);
  const [updateIds, setUpdateIds] = useState([]);
  const [updatePurpose, setUpdatePurpose] = useState("updates");
  const [handleConfirmationModalOpen, setHandleConfirmationModalOpen] = useState(false);
  const [updateData, setUpdateData] = useState([]);
  const [showSendUpdates, setShowSendupdates] = useState(false);
  const [spocProjects, setSpocProjects] = useState([]);
  const [selectedProjectIds, setSelectedProjectIds] = useState([]);
  const { fetchProjectsSheets } = useContext(SheetsContext);
  const [spockName, setSpockName] = useState("");
  const [spockEmail, setSpockEmail] = useState("");
  const [sheetsToBeShown, setSheetsToBeShown] = useState([]);
  const [filterClicked, setFilterClicked] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [editFields, setEditFields] = useState([]);
  const [showSaveCancelButtons, setShowSaveCancelButtons] = useState(false);
  const [editedValues, setEditedValues] = useState({});
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  const [selectedColumnName, setSelectedColumnName] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [editMode, setEditMode] = useState([]);
  const projectNavs = [
    { name: "All Projects", isAuth: true },
    { name: "Uploaded Sheets", isAuth: true }
  ];
  const [selectedTab, setSelectedTab] = useState("All Projects");
  const [pinStates, setPinStates] = useState({
    "All Projects": false,
    "Recently Viewed": false,
  });


  // const handleKeyDown = async (e, rowIndex, columnName, projectId) => {
  //   if (e.key === "Enter") {
  //     const currentValue = editedValues[`${rowIndex}-${columnName}`];
  //     setEditFields(prev => {
  //       const updatedFields = [...prev];
  //       const existingIndex = updatedFields.findIndex(field => field.projectId === projectId && field[columnName]);

  //       if (existingIndex > -1) {
  //         updatedFields[existingIndex][columnName] = currentValue;
  //       } else {
  //         updatedFields.push({
  //           projectId: projectId,
  //           [columnName]: currentValue
  //         });
  //       }

  //       return updatedFields;
  //     });

  //     e.preventDefault();
  //     if (["s_fte_cost", "s_subcon_cost", "s_total_project_cost", "s_fte_qre_cost", "s_subcon_qre_cost", "s_qre_cost", "s_rd_credits", "s_total_hours"].includes(columnName)) {
  //       setSelectedMenuItem(currentValue);
  //       setSelectedColumnName(columnName);
  //       setSelectedProjectId(projectId);
  //     } else {
  //       await handleSave(projectId);
  //       fetchProjects();
  //       setEditMode(prev => prev.filter(item => !(item.rowIndex === rowIndex && item.columnName === columnName)));
  //     }
  //     setShowSaveCancelButtons(true);
  //   }
  // };



  // const handleSave = async () => {
  //   try {
  //     console.log("editFields", editFields);

  //     const queryParams = new URLSearchParams();

  //     // Collect unique project IDs
  //     const uniqueProjectIds = [...new Set(editFields.map(field => field.projectId))];

  //     editFields.forEach((field) => {
  //       Object.entries(field).forEach(([key, value]) => {
  //         if (key !== 'projectId') {
  //           queryParams.append(key, value);
  //         }
  //       });
  //     });

  //     const tokens = localStorage.getItem('tokens');
  //     const token_obj = JSON.parse(tokens);

  //     // Loop through each unique projectId and make the request
  //     for (const projectId of uniqueProjectIds) {
  //       const queryString = queryParams.toString();
  //       const response = await axios.put(
  //         `${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/${projectId}/edit-project${queryString ? `?${queryString}` : ""}`,
  //         {},
  //         {
  //           headers: { 'Authorization': `Bearer ${token_obj?.accessToken}` },
  //         }
  //       );

  //       if (response?.data?.success) {
  //         console.log(`Successfully saved for projectId ${projectId}:`, response.data);
  //         fetchProjects();
  //       } else {
  //         console.error("API call unsuccessful:", response?.data);
  //       }
  //     }
  //     setEditFields([]);
  //     setShowSaveCancelButtons(false);
  //   } catch (error) {
  //     console.error("Error saving changes:", error);
  //   }
  // };

  // const handleCancel = () => {
  //   fetchProjects();
  //   setEditFields([]);
  //   setEditedValues({});
  //   setShowSaveCancelButtons(false);
  // };

  // useEffect(() => {
  //   // setShowSaveCancelButtons(editFields.length > 0);
  // }, [editFields]);

  const [showAddProjectsModal, setShowAddProjectsModal] = useState(false);
  // const [company, setCompany] = useState("");
  const appliedFilters = {
    company: projectFilterState.company,
  };

  let projectsOptions;
  useEffect(() => {
    const shouldFetchWithFiltersProjects =
      projectFilterState.company?.length > 0 ||
      projectFilterState.spocName?.length > 0 ||
      projectFilterState.spocEmail?.length > 0 ||
      projectFilterState.accountingYear?.length > 0 ||
      projectFilterState.totalExpense?.length > 0 ||
      projectFilterState.rndExpense?.length > 0 ||
      projectFilterState.rndPotential?.length > 0;

    if (shouldFetchWithFiltersProjects) {
      projectsOptions = {
        ...(projectFilterState.companyId?.length > 0 && {
          companyIds: projectFilterState.companyId,
        }),
        ...(projectFilterState.spocName?.length > 0 && {
          spocName: projectFilterState.spocName,
        }),
        ...(projectFilterState.spocEmail?.length > 0 && {
          spocEmail: projectFilterState.spocEmail,
        }),
        ...(projectFilterState.accountingYear?.length > 0 && {
          accountingYear: projectFilterState.accountingYear,
        }),
        ...(projectFilterState.totalExpense && {
          minTotalExpense: projectFilterState.totalExpense[0],
        }),
        ...(projectFilterState.totalExpense && {
          maxTotalExpense: projectFilterState.totalExpense[1],
        }),
        ...(projectFilterState.rndExpense && {
          minRnDExpense: projectFilterState.rndExpense[0],
        }),
        ...(projectFilterState.rndExpense && {
          maxRnDExpense: projectFilterState.rndExpense[1],
        }),
        ...(projectFilterState.rndPotential && {
          minRnDPotential: projectFilterState.rndPotential[0],
        }),
        ...(projectFilterState.rndPotential && {
          maxRnDPotential: projectFilterState.rndPotential[1],
        }),
      };
    }
  }, [projectFilterState]);

  useEffect(() => {
    if (projectsSheets && projectsSheets.length > 0) {
      let i = 0;
      let newSheets = [];
      for (; i < itemsPerPage; i++) {
        let obj = {};
        for (let key in projectsSheets[0]) {
          obj[key] = "";
        }
        newSheets.push(obj);
      }
      setSheetsToBeShown(newSheets);
    }
  }, [itemsPerPage]);

  const handleUpdateSpockData = (spName, spMail) => {
    setSpockName(spName);
    setSpockEmail(spMail);
  }

  const handleSelectedTab = (name) => {
    setSelectedTab(name);
  }

  const handleSendMail = async ({ updateIds }) => {
    toast.loading(`${updatePurpose} sending...`);
    const querryData = { updateIds: [...updateIds], purpose: "PROJECT", spocName: spockName, spocEmail: spockEmail };
    if (updatePurpose === "updates") {
      querryData.sendupdate = true;
    }
    try {
      const res = await axios.post(`${BaseURL}/api/v1/contacts/${localStorage.getItem(
        "userid"
      )}/update-spoc`, querryData, Authorization_header());
      toast.dismiss();
      toast.success(`${updatePurpose} sent successfully...`);

    } catch (error) {
      toast.dismiss();
      toast.error(error?.response?.data?.message || `Failed to send ${updatePurpose}. Server error`);
      console.error(error);
    }
  }


  const filterSpocProjects = () => {

    const sp = projects?.filter((p) => {
      return ((!p.spocName || !p.spocEmail || p.spocEmail === "" || p.spocName === ""))
    })
    setSpocProjects(sp);
  }

  useEffect(() => {
    filterSpocProjects();
  }, [projects])

  useEffect(() => {
    const updatedPinStates = {
      "All Projects": pinnedObject.PROJ === "ALL",
      "Recently Viewed": pinnedObject.PROJ === "RV",
    };
    setPinStates(updatedPinStates);
  }, [pinnedObject.PROJ]);

  useEffect(() => {
    const shouldFetchWithFiltersProjects =
      projectFilterState.companyIds?.length > 0 ||
      projectFilterState.spocName?.length > 0 ||
      projectFilterState.spocEmail?.length > 0 ||
      projectFilterState.accountingYear?.length > 0 ||
      projectFilterState.totalExpense?.length > 0 ||
      projectFilterState.rndExpense?.length > 0 ||
      projectFilterState.rndPotential?.length > 0;

    if (shouldFetchWithFiltersProjects) {
      let options = {
        ...(projectFilterState.companyId?.length > 0 && {
          client: projectFilterState.companyId,
        }),
        ...(projectFilterState.accountingYear?.length > 0 && {
          accountingYear: projectFilterState.accountingYear,
        }),
        ...(projectFilterState.spocName?.length > 0 && {
          spocName: projectFilterState.spocName,
        }),
        ...(projectFilterState.spocEmail?.length > 0 && {
          spocEmail: projectFilterState.spocEmail,
        }),
        ...(projectFilterState.totalExpense && {
          minTotalExpense: projectFilterState.totalExpense[0],
        }),
        ...(projectFilterState.totalExpense && {
          maxTotalExpense: projectFilterState.totalExpense[1],
        }),
        ...(projectFilterState.rndExpense && {
          minRnDExpense: projectFilterState.rndExpense[0],
        }),
        ...(projectFilterState.rndExpense && {
          maxRnDExpense: projectFilterState.rndExpense[1],
        }),
        ...(projectFilterState.rndPotential && {
          minRnDPotential: projectFilterState.rndPotential[0],
        }),
        ...(projectFilterState.rndPotential && {
          maxRnDPotential: projectFilterState.rndPotential[1],
        }),
      };
      fetchProjects(options);
    }
    // else {
    //   // fetchProjects();
    // }
  }, [currentState]);

  const applyFiltersAndFetch = (filters) => {
    if (areFiltersApplied(appliedFilters)) {
      fetchProjects(filters);
    } else {
      // toast.error("Please select at least one filter.");
      fetchProjects(filters);
    }
  };

  const totalPagesProjects = Math.ceil(filteredRows?.length / itemsPerPage);
  const totalPagesSheets = Math.ceil(projectsSheets?.length / itemsPerPage);

  const handleChangePage = (newPage) => {
    setCurrentPageProjects(newPage);

  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
    // setMinRows(items)
    setCurrentPageProjects(1);
  };

  const currentData = filteredRows?.slice(
    (currentPageProjects - 1) * itemsPerPage,
    currentPageProjects * itemsPerPage
  );

  while (currentData?.length < itemsPerPage) {
    currentData?.push({});
  }

  const handleUploadClick = () => {
    setModalOpen(true);
  };


  const handleProjectsUploadClick = () => {
    setShowAddProjectsModal(true);
  }

  const handleProjectsUploadClose = () => {
    setShowAddProjectsModal(false);
  }

  const handleSendUpdatesClick = (val) => {
    setUpdateIds([]);
    if (updatePurpose === 'updates') {
      setShowSendupdates(true);
    }
    setUpdatePurpose("updates");
  }

  const handleShowSendUpdates = () => {
    setShowSendupdates(!showSendUpdates);
  }

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const handleSearch = (input) => {
    setSearch(input);

  };

  useEffect(() => {
    if (projects) {
      const filteredData = projects?.filter(
        (task) => {
          return task?.projectName?.toString()?.toLowerCase()?.includes(search?.toLowerCase()) ||
            task?.projectId?.toString()?.toLowerCase()?.includes(search?.toLowerCase()) ||
            task?.projectCode?.toString()?.toLowerCase()?.includes(search?.toLowerCase()) ||
            task.firstName?.toString()?.toLowerCase().includes(search.toLowerCase()) ||
            task.lastName?.toString()?.toLowerCase().includes(search.toLowerCase()) ||
            task.middleName?.toString()?.toLowerCase().includes(search.toLowerCase()) ||
            task.companyName?.toString()?.toLowerCase().includes(search.toLowerCase()) ||
            task.spocEmail?.toString()?.toLowerCase().includes(search.toLowerCase()) ||
            task.spocName?.toString()?.toLowerCase().includes(search.toLowerCase()) ||
            task?.description?.toString()?.toLowerCase()?.includes(search?.toLowerCase()) ||
            task?.companyId?.toString()?.toLowerCase()?.includes(search?.toLowerCase()) ||
            task?.company?.toString()?.toLowerCase()?.includes(search?.toLowerCase()) ||
            task?.accountingYear?.toString()?.toLowerCase()?.includes(search?.toLowerCase()) ||
            task?.totalExpense?.toString()?.toLowerCase()?.includes(search?.toLowerCase()) ||
            task?.RnDExpenseCumulative?.toString()?.toLowerCase()?.includes(search?.toLowerCase()) ||
            task?.rndpotential?.toString()?.toLowerCase()?.includes(search?.toLocaleLowerCase()) ||
            task?.accountingYear?.toString()?.includes(search?.toLowerCase());
        })

      setFilteredRows(filteredData);
      setCurrentPageProjects(1);

    } else {
      setFilteredRows([]);
    }
  }, [projects, search]);

  const handleSelectedHeaderItem = (item) => {
    setCurrentState(item);
  };

  useEffect(() => {
    setCurrentState(
      pinnedObject?.PROJ === "RV" ? "Recently Viewed" : "All Projects"
    );
  }, [localStorage?.getItem("keys")]);

  const togglePinState = (selectedHeading) => {
    setPinStates((prevStates) => {
      const resetStates = Object.keys(prevStates).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {});

      const newState = {
        ...resetStates,
        [selectedHeading]: !prevStates[selectedHeading],
      };

      const allFalse =
        !newState["All Projects"] && !newState["Recently Viewed"];
      if (allFalse) {
        newState["All Projects"] = true;
      }

      return newState;
    });
  };

  const updatePinState = async (newState) => {
    const newPinnedObject = {
      ...pinnedObject,
      PROJ: newState,
    };

    const pinString = Object.entries(newPinnedObject)
      .map(([key, value]) => `${key}:${value}`)
      .join("|");

    const config = {
      method: "put",
      url: `${BaseURL}/api/v1/users/${localStorage.getItem(
        "userid"
      )}/edit-user`,
      headers: { "Content-Type": "application/json" },
      data: JSON.stringify({ pin: pinString }),
    };

    try {
      const response = await axios.request(config);

      fetchUserDetails();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const newState = Object.keys(pinStates).find(
      (key) => pinStates[key] === true
    );

    if (newState) {
      const newStateValue = newState === "All Projects" ? "ALL" : "RV";

      updatePinState(newStateValue)
        .then(() => {
        })
        .catch((error) => {
          console.error("Failed to update pin state:", error);
        });
    }
  }, [pinStates]);

  useEffect(() => {
    getSelectedTab(selectedTab);
    setCurrentPageProjects(1)
  }, [selectedTab])

  const handleUploadProject = async (values) => {
    const apiUrl = `${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/${values.companyId}/projects-upload`;

    const data = {
      companyId: values.companyId,
      projects: values.file,
    };
    toast.loading("Uploading projects sheet....");
    try {
      const tokens = localStorage.getItem('tokens');
      const token_obj = JSON.parse(tokens);
      const response = await axios.post(apiUrl, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          'Authorization': `Bearer ${token_obj?.accessToken}`
        }
      });
      handleProjectsUploadClose();
      fetchProjectsSheets();
      toast.dismiss();
      toast.success(response?.data?.message || "Projects uploaded successfully");
    } catch (error) {
      console.error(error);
      toast.dismiss();
      toast.error(error?.response?.data?.message || "Failed to upload projects sheet.");
    }
  };

  const handleFilterClick = () => {
    setFilterClicked(!filterClicked);
    setDrawerOpen(!drawerOpen);
    setFilterPanelOpen(!filterPanelOpen);
  };

  const handleFilterPanelClose = () => {
    setFilterPanelOpen(false);
    setTimeout(() => {
      setDrawerOpen(false);
      setFilterClicked(false);
    }, 0);
  };

  const handleFilterClose = () => {
    setFilterPanelOpen(false);
  };

  const countActiveFilters = () => {
    let count = 0;
    if (projectFilterState?.company?.length > 0) count += 1;
    if (projectFilterState?.accYear?.length > 0) count += 1;
    if (Array.isArray(projectFilterState?.spocName)) {
      if (projectFilterState.spocName.some(spocName => spocName?.trim() !== "")) {
        count += 1;
      }
    }
    if (Array.isArray(projectFilterState?.spocEmail)) {
      if (projectFilterState.spocEmail.some(spocEmail => spocEmail?.trim() !== "")) {
        count += 1;
      }
    }
    if (Array.isArray(projectFilterState?.totalExpense)) {
      if (projectFilterState.totalExpense.some(expense => expense > 0)) {
        count += 1;
      }
    }
    if (Array.isArray(projectFilterState?.rndExpense)) {
      if (projectFilterState.rndExpense.some(expense => expense > 0)) {
        count += 1;
      }
    }
    if (Array.isArray(projectFilterState?.rndPotential)) {
      if (projectFilterState.rndPotential.some(potential => potential > 0)) {
        count += 1;
      }
    }

    return count;
  };


  return (
    <>
      {drawerOpen && <div style={styleConstants.overlay} />}
      <Box
        sx={{
          opacity: drawerOpen ? 15 : 1,
          transition: 'opacity 0.3s ease-in-out',
        }}
      >
        {/* {showSaveCancelButtons && (
          <>
            <Button variant="contained" color="primary" onClick={handleSave}>
              Save
            </Button>
            <Button variant="outlined" color="secondary" onClick={handleCancel}>
              Cancel
            </Button>
          </>
        )} */}
        <Box>
          <SpocModalForm open={showSendUpdates} tableColumn={tableData} handleClose={handleShowSendUpdates} handleSendMail={handleSendMail} handleSurveysMailOpen={handleShowSendUpdates} handleConfirmationModalOpen={handleConfirmationModalOpen} updateData={updateData} updatePurpose={updatePurpose} projects={projects} handleUpdateSpockData={handleUpdateSpockData} fetchProjects={fetchProjects} />
        </Box >
        <TableIntro
          heading={
            pinnedObject?.PROJ === "RV" ? "Recently Viewed" : "All Projects"
          }
          btnName={"New Project"}
          btnName2={"SPOC"}
          btnName3={"Upload"}
          page={"project"}
          data={projects}
          totalItems={filteredRows?.length || 0}
          currentPage={currentPageProjects}
          itemsPerPage={itemsPerPage}
          onUploadClick={handleUploadClick}
          onUploadClick2={handleSendUpdatesClick}
          onUploadClick3={handleProjectsUploadClick}
          onSearch={handleSearch}
          items={["All Projects", "Recently Viewed"]}
          latestUpdateTime={latestUpdateTime}
          onApplyFilters={applyFiltersAndFetch}
          appliedFilters={appliedFilters}
          createPermission={useHasAccessToFeature("F013", "P000000007")}
          searchPermission={useHasAccessToFeature("F013", "P000000009")}
          onSelectedItem={handleSelectedHeaderItem}
          isPinnedState={pinStates[currentState]}
          onPinClicked={() => togglePinState(currentState)}
          projectNavs={projectNavs}
          handleSelectedTab={handleSelectedTab}
          selectedTab={selectedTab}
          totalSheetsNumber={projectsSheets?.length}
        />
        <ProjectsAddModal
          open={showAddProjectsModal}
          handleClose={handleProjectsUploadClose}
          handleSubmit={handleUploadProject}
          type={"upload"}
        />
        <ProjectModal
          open={modalOpen}
          handleClose={handleModalClose}
          fetchProjectData={fetchProjects}
        />
        <CustomPagination
          currentPage={currentPageProjects}
          totalPages={selectedTab === "All Projects" ? totalPagesProjects : totalPagesSheets}
          changePage={handleChangePage}
          changeItemsPerPage={handleChangeItemsPerPage}
          minRows={20}
        />
        <Box sx={{ display: "flex", pt: 0, pb: page === "activity" ? -1 : 0 }}>
          <Box sx={{ marginLeft: "9px", marginTop: "-120px", display: "flex", alignItems: "center" }}>
            {!(page === "alerts") && (
              <Badge
                badgeContent={countActiveFilters()}
                color="error"
                overlap="circular"
                sx={{
                  zIndex: 2,
                  marginRight: "0px",
                  '& .MuiBadge-badge': {
                    minWidth: '10px',
                    height: '16px',
                    fontSize: '10px',
                    paddingLeft: '5',
                    transform: 'translate(25%, -25%)',
                    backgroundColor: '#FD5707',
                  },
                }}
              >
                <HiFilter
                  style={styleConstants.filterDownloadStyle}
                  onClick={handleFilterClick}
                />
              </Badge>
            )}
          </Box>
          <Drawer
            anchor="left"
            open={drawerOpen}
            onClose={handleFilterPanelClose}
            sx={{
              width: '300px',
              flexShrink: 0,
            }}
            variant="persistent"
          >
            {/* <AccountFilters /> */}
            {filterPanelOpen && (
              <ProjectsFilters
                handleClose={handleFilterPanelClose}
                open={filterPanelOpen}
                page={page}
                documentType={documentType}
                onApplyFilters={onApplyFilters}
                style={{ position: 'absolute', left: 0 }}
              />
            )}
          </Drawer>
        </Box>
        {/** Add the projects upload modal Open here **/}
        <Box
          sx={{
            flexGrow: 1,
            marginLeft: drawerOpen ? '300px' : '0',
            // maxHeight: "82vh",
            // overflowY: "auto",
          }}
        >
          {selectedTab === "All Projects" && <TableContainer
            sx={{
              maxHeight: "72vh",
              overflowY: "auto",
              borderTopLeftRadius: "10px",
            }}>

            <Table sx={{ minWidth: 650, borderBottomLeftRadius: "20px", }} aria-label="simple table">
              <TableHeader tableData={tableData} page="projects" />
              {!loading && <ProjectsTableBody
                data={currentData}
                currentPage={currentPageProjects}
                itemsPerPage={itemsPerPage}
                projectId={projectId}
                fetchProjects={fetchProjects}
                editFields={editFields}
              // onKeyDown={handleKeyDown}
              />
              }
            </Table>
            {loading && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "50px",
                  minHeight: "380px",
                }}
              >
                <CircularProgress sx={{ color: "#00A398" }} />
              </div>
            )}

            {currentData?.length === 0 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "50px",
                  minHeight: "380px",
                }}
              >
                No projects found.
              </div>
            )}
          </TableContainer>}
        </Box>
        <Box
          sx={{
            flexGrow: 1,
            marginLeft: drawerOpen ? '300px' : '0',
            // maxHeight: "82vh",
            // overflowY: "auto",
          }}
        >
          {selectedTab === "Uploaded Sheets" && <SheetsListing
            sx={{
              maxHeight: "82vh",
              overflowY: "auto",
              borderTopLeftRadius: "20px",
            }}
            page={"projects"} projectsSheets={projectsSheets} itemsPerPage={itemsPerPage} />}
        </Box>
      </Box>
      {/* <CustomPagination
        currentPage={currentPageProjects}
        totalPages={selectedTab === "All Projects" ? totalPagesProjects : totalPagesSheets}
        changePage={handleChangePage}
        changeItemsPerPage={handleChangeItemsPerPage}
        minRows={20}
      /> */}
      <Toaster />
    </>
  );
}

export default ProjectsTableStack;