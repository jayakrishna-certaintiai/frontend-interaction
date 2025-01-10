import { CircularProgress, Table, TableContainer, Box, Drawer, Badge, Tooltip, DialogContent, DialogActions, createTheme, Typography, TextField, ThemeProvider, Dialog, DialogTitle, Button, Switch, TableCell, Snackbar, Alert } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { ClientContext } from "../../context/ClientContext";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import CustomPagination from "../Common/CustomPagination";
import TableHeader from "../Common/TableHeader";
import TableIntro from "../Common/TableIntro";
import usePinnedData from "../CustomHooks/usePinnedData";
import CompanyModal from "./CompanyModal";
import CompanyTableBody from "./CompanyTableBody";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import { FilterListContext } from "../../context/FiltersListContext";
import { Authorization_header, token_obj } from "../../utils/helper/Constant";
import { HiFilter } from "react-icons/hi";
import AccountFilters from "./AccountFilters";
import StraightIcon from '@mui/icons-material/Straight';
import { DataGrid, GridToolbarColumnsButton } from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";
import { postRecentlyViewed } from "../../utils/helper/PostRecentlyViewed";

const tableData = {
  columns: [
    "Account Name",
    "Account ID",
    "Total Projects",
    "Billing Country",
    "Auto Send Interaction",
    "Total Expense",
    "Total QRE Expense",
    "Primary Contact",
    "Phone",
    "Email Address",
  ],
  rows: [
    {
      id: 1,
      companyName: "Apple Inc.",
      projects: 12,
      companySite: "California",
      billingState: "California",
      type: "Parent",
      spoc: "Adam Smith",
      phone: "(336) 222-7000",
      mail: "adam.smith@apple.com",
    },
    {
      id: 2,
      companyName: "Burlington Textiles Corp of America",
      projects: 8,
      companySite: "Texas",
      billingState: "Texas",
      type: "Direct",
      spoc: "Trisha Col",
      phone: "(632) 782-2619",
      mail: "col.trisha@btca.com",
    },
  ],
};
const styleConstants = {
  filterDownloadStyle: {
    color: "white",
    borderRadius: "50%",
    backgroundColor: "#00A398",
    fontSize: "28px",
    padding: "5px",
    marginRight: "16px",
    cursor: "pointer",
    // opacity: opacityValue,
  },
  tableContainerStyle: {
    borderLeft: "1px solid #E4E4E4",
    // backgroundColor: `rgba(255, 255, 255, ${opacityValue})`, 
  },
};
const cellStyle1 = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  borderLeft: "1px solid #ddd",  // Added
  textAlign: "center",
  fontSize: "13px",
  py: 0,
};
const headerCellStyle = {
  fontSize: "13px",
  borderRight: "1px solid #ddd",
  borderLeft: "1px solid #ddd",
  whiteSpace: "nowrap",
  py: 0.8,
  textAlign: "left",
  position: "sticky",
  top: 0,
  zIndex: 10,
  backgroundColor: "#ececec",
  cursor: "pointer",
};
const theme = createTheme({
  components: {
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: '#00A398 !important',
          height: '-5em',
        },
        checked: {
          color: '#00A398 !important',
        },
        menu: {
          sx: {
            width: '150px',
            fontSize: '12px',
            padding: '4px 8px',
          },
        },
      },
    },
  },
});
function CompanyTableStack({
  data,
  latestUpdateTime,
  getData,
  onApplyFilters,
  appliedFilters,
  loading,
  page,
  documentType = "",
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const { clientFilters, setClientFilters, triggerClientClearFilters, fetchClientData, getAccountsSortParams } = useContext(ClientContext);
  const [filterClicked, setFilterClicked] = useState(false);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const { clientList } = useContext(FilterListContext);
  const { pinnedObject } = usePinnedData();
  const [pinStates, setPinStates] = useState({
    "All Accounts": false,
    "Recently Viewed": false,
  });
  const { fetchUserDetails, fetchClientList } = useContext(FilterListContext);
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);
  const [highlightedRows, setHighlightedRows] = useState({});
  const [editFields, setEditFields] = useState({});
  const [editedCells, setEditedCells] = useState([]);
  const [editedValues, setEditedValues] = useState({});
  const [columnWidths, setColumnWidths] = useState({});
  // Add missing states
  const [toggleStates, setToggleStates] = useState({});
  const [companyId, setCurrentCompanyId] = useState(null);
  const [currentToggleState, setCurrentToggleState] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const navigate = useNavigate();

  const fieldNameMapping = {
    companyid: "companyId",
    accountname: "companyName",
    accountid: "companyIdentifier",
    totalprojects: "projectsCount",
    billingcountry: "billingCountry",
    autosendinteraction: "autoSendInteractions",
    totalexpense: "totalProjectCost",
    totalqreexpense: "totalRnDCost",
    primarycontact: "primaryContact",
    phone: "phone",
    emailaddress: "email",
  };
  function formatCurrency(amount, locale, currency) {
    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    });
    let formattedAmount = formatter.format(amount);
    formattedAmount = formattedAmount.replace(/[a-zA-Z]/g, '').trim();
    return formattedAmount;
  }
  const removeSpecialCharsAndLowerCase = (str) => {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "");
  };
  useEffect(() => {
    if (data) {
      const mappedRows = data.map((row) => {
        const mappedRow = {};
        Object.keys(fieldNameMapping).forEach((field) => {
          const mappedField = fieldNameMapping[field];
          if (mappedField === "totalProjectCost" || mappedField === "totalRnDCost") {
            mappedRow[field] = formatCurrency(row[mappedField], "en-US", row?.currency || "USD");
          } else {
            mappedRow[field] = row[mappedField] || "";
          }
        });
        mappedRow.id = row.companyId || `generated-id-${Math.random()}`;
        return mappedRow;
      });
      setRows(mappedRows);
    } else {
      setRows([]);
    }
  }, [data]);

  const mappedRows = data?.map((row) => {
    // console.log("row", row.companyId);

    const mappedRow = {};
    Object.keys(fieldNameMapping).forEach((field) => {
      const mappedField = fieldNameMapping[field];
      mappedRow[field] = row[mappedField] || "";
    });
    mappedRow.id = row.companyId || `generated-id-${Math.random()}`;
    return mappedRow;
  });

  const [rows, setRows] = useState(mappedRows);
  useEffect(() => {
    const lowerCaseSearch = search?.toLowerCase();
    if (search) {
      const filteredData = rows.filter((row) =>
        Object.values(row)
          .filter(Boolean)
          .some((value) =>
            value.toString().toLowerCase().includes(lowerCaseSearch)
          )
      );
      setFilteredRows(filteredData);
    } else {
      setFilteredRows(rows);
    }
  }, [search, rows]);
  const handleColumnClick = (col) => {
    const fieldName = removeSpecialCharsAndLowerCase(col);
    const mappedField = fieldNameMapping[fieldName];

    if (sortField === mappedField) {
      if (sortOrder === "asc") {
        setSortOrder("dsc");
      } else if (sortOrder === "dsc") {
        setSortOrder(null);
        setSortField(null);
      } else {
        setSortOrder("asc");
      }
    } else {
      setSortField(mappedField);
      setSortOrder("asc");
    }
  };
  useEffect(() => {
    if (page === "accounts") {
      getAccountsSortParams({ sortField, sortOrder });
      const options = {
        sortField,
        sortOrder
      };
      fetchClientList(options);
    }
  }, [sortField, sortOrder, page]);

  const renderSortIcons = (column, index) => {
    const fieldName = removeSpecialCharsAndLowerCase(column);
    const mappedField = fieldNameMapping[fieldName];
    let upColor = activeColor;
    let downColor = activeColor;
    let upOpacity = 0.6;
    let downOpacity = 0.6;
    if (sortField === mappedField) {
      if (sortOrder === "asc") {
        upColor = "#FD5707";
        downColor = inactiveColor;
        upOpacity = 10.8;
        downOpacity = 0.8;
      } else if (sortOrder === "dsc") {
        upColor = inactiveColor;
        downColor = "#FD5707";
        upOpacity = 0.2;
        downOpacity = 0.8;
      }
    }

    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <StraightIcon
          fontSize="small"
          style={{
            color: upColor,
            opacity: upOpacity,
            marginRight: -5,
            fontSize: "17px",
          }}
          onClick={() => handleColumnClick(column)}
        />
        <StraightIcon
          fontSize="small"
          style={{
            color: downColor,
            opacity: downOpacity,
            marginLeft: -5,
            fontSize: "17px",
            transform: "rotate(180deg)",
          }}
          onClick={() => handleColumnClick(column)}
        />
      </Box>
    );
  };
  const sortRows = (rows) => {
    if (!sortField || !sortOrder) return rows;
    return [...rows].sort((a, b) => {
      const fieldA = a[sortField];
      const fieldB = b[sortField];
      if (fieldA < fieldB) {
        return sortOrder === "asc" ? -1 : 1;
      }
      if (fieldA > fieldB) {
        return sortOrder === "asc" ? 1 : -1;
      }
      return 0;
    });
  };

  useEffect(() => {
    const sortedRows = sortRows(rows);
    setRows(sortedRows);
  }, [sortField, sortOrder]);

  useEffect(() => {
    // Only update if `toggleStates` has not been set yet
    if (Object.keys(toggleStates).length === 0 && mappedRows.length > 0) {
      const initialToggleStates = {};
      mappedRows.forEach(row => {
        initialToggleStates[row.companyid] = row?.autosendinteraction === 1;
        console.log("initialToggleStates", initialToggleStates);

      });
      setToggleStates(initialToggleStates);
    }
  }, [mappedRows, toggleStates]); // D
  const handleToggleChange = (e, item) => {
    // Get the updated checked state (true or false)
    const updatedState = e.target.checked;

    // Update the toggleStates object with the new state for the corresponding companyId
    setToggleStates((prevState) => ({
      ...prevState,
      [item.companyId]: updatedState,  // Set the state based on companyId
    }));
    setDialogOpen(true)
  };


  const handleDialogClose = async (confirm) => {
    const dataCompanyIds = data.map(item => item.companyId); // Extract all companyIds from data
    console.log("com dataCompanyIds ", dataCompanyIds);

    setDialogOpen(false);

    // Determine the toggle state based on user confirmation
    const updatedToggleState = confirm ? 1 : 0; // If confirm is true (Yes), set it to 1, else 0
    setCurrentToggleState(updatedToggleState); // Update the current toggle state

    // If confirmed (Yes), we send the toggle state to the backend and update the switch
    if (confirm) {
      const querryData = {
        toggle: updatedToggleState.toString(), // Pass the toggle state as a string for the API
      };

      try {
        const res = await axios.post(
          `${BaseURL}/api/v1/company/${dataCompanyIds}/${updatedToggleState}/toggle-auto-interactions`,
          querryData,
          Authorization_header()
        );
        setSnackbarMessage(`Automatic interactions turned ${updatedToggleState === 1 ? "on" : "off"} successfully.`);

        // Update toggleStates to reflect the new state after the successful API call
        setToggleStates((prevStates) => ({
          ...prevStates,
          ...data.reduce((acc, item) => {
            acc[item.companyId] = updatedToggleState;
            return acc;
          }, {}),
        }));

      } catch (error) {
        // console.error("Error sending interactions:", error);
        // setSnackbarMessage("Error sending interactions. Please try again.");
      } finally {
        setSnackbarOpen(true);
      }
    } else {
      setToggleStates((prevStates) => ({
        ...prevStates,
        ...data.reduce((acc, item) => {
          acc[item.companyId] = 0;
          return acc;
        }, {}),
      }));
    }
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };
  const columns = tableData.columns.map((col) => {
    const fieldName = removeSpecialCharsAndLowerCase(col);
    const mappedField = fieldNameMapping[fieldName];
    return {
      field: fieldName,
      headerName: col,
      width: 300,
      sortable: false,
      headerAlign: 'center',
      renderHeader: () => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {col}
          {renderSortIcons(col, mappedField)}
        </Box>
      ),
      renderCell: (params) => {
        const isEditingCell = editedCells.some(
          (cell) => cell.rowId === params.row.id && cell.field === params.field
        );
        const isFieldEdited = editFields[params.row.id]?.hasOwnProperty(mappedField);
        const cellStyle = {
          backgroundColor: isEditingCell || isFieldEdited ? "#FBCEB1" : "transparent",
          padding: "0px",
        };
        // console.log("toggleStates", toggleStates);

        if (params.field === "autosendinteraction") {
          console.log("companyId", companyId);

          return (
            <>
              {/* Loop through data and check if the companyId matches */}
              {data.map((item) => {
                console.log("item", item.companyId);

                console.log("params", params.id);
                console.log("toggleStates", toggleStates);

                // Check if the row's companyId matches the current item
                if (params.id === item.companyId) {
                  // Set the switch checked state based on the toggleStates for that companyId
                  const isChecked = toggleStates[item.companyId] || false;
                  return (
                    <div key={item.companyId} style={{ marginBottom: "10px" }}>
                      <Switch
                        checked={isChecked}
                        onChange={(e) => handleToggleChange(e, item)}
                      />
                    </div>
                  );
                }
                return null;
              })}

              {/* Dialog and Snackbar logic remains unchanged */}
              <Dialog
                open={dialogOpen}
                onClose={() => handleDialogClose(false)}
                aria-labelledby="confirmation-dialog-title"
                aria-describedby="confirmation-dialog-description"
                BackdropProps={{
                  style: { backgroundColor: 'rgba(0, 0, 0, 0)', boxShadow: 'none' },
                }}
                PaperProps={{
                  style: {
                    boxShadow: 'none',
                    borderRadius: '10px',
                    overflow: 'visible',
                    border: '2px solid #00A398',
                  }
                }}
              >
                <DialogTitle id="confirmation-dialog-title">
                  <h6>Confirm Action</h6>
                </DialogTitle>
                <DialogContent>
                  Do you want to turn {currentToggleState ? "on" : "off"} auto-send interactions for all projects?
                </DialogContent>
                <DialogActions>
                  <Button
                    onClick={() => handleDialogClose(false)}
                    variant="contained"
                    sx={{
                      color: "white",
                      backgroundColor: "#9F9F9F",
                      "&:hover": { backgroundColor: "#9F9F9F" },
                      borderRadius: "20px",
                      mr: 2,
                    }}
                  >
                    No
                  </Button>
                  <Button
                    onClick={() => handleDialogClose(true)}
                    variant="contained"
                    sx={{
                      color: "white",
                      backgroundColor: "#00A398",
                      "&:hover": { backgroundColor: "#00A398" },
                      borderRadius: "20px",
                    }}
                    autoFocus
                  >
                    Yes
                  </Button>
                </DialogActions>
              </Dialog>
              <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={handleSnackbarClose}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
              >
                <Alert onClose={handleSnackbarClose} severity="info" sx={{ width: '100%' }}>
                  {snackbarMessage}
                </Alert>
              </Snackbar>
            </>
          );
        }

        const isCentered = ["autosendinteraction"].includes(params.field);
        const displayValue = editedValues[`${params.id}-${params.field}`] || params.value;

        if (
          params.field === "accountname" ||
          params.field === "totalprojects" ||
          params.field === ""
        ) {
          return (
            <Typography
              className="value-text"
              sx={{
                justifyContent: isCentered
                  ? "center"
                  : "flex-start",
                display: "flex",
                alignItems: "center",
                height: "100%",
                width: "100%",
                padding: "0 10px",
                textOverflow: "ellipsis",
                overflow: "hidden",
                color: "#00A398",
                textDecoration: "underline",
                fontSize: "13px",
                lineHeight: 2.5,
                marginBottom: "0",
                ...cellStyle,
              }}
              title={displayValue}
            >
              {displayValue}
            </Typography>
          );
        }

        return (
          <div style={cellStyle}>
            {displayValue}
          </div>
        );
      }
    };
  });


  const activeColor = "#404040";
  const inactiveColor = "#ccc";
  let upColor = activeColor;
  let downColor = activeColor;
  if (sortField === columns) {
    if (sortOrder === "asc") {
      downColor = "#FD5707";
      upColor = inactiveColor;
    } else if (sortOrder === "dsc") {
      upColor = "#FD5707";
      downColor = inactiveColor;
    }
  }
  const handleProjectClick = (id) => {
    console.log("id,id", id);
    (async () => {
      await postRecentlyViewed(id, "company");
      navigate(`/accounts/info?companyId=${encodeURIComponent(id)}`);
    })();
  };
  const handleCompanyClick = (id) => {
    (async () => {
      await postRecentlyViewed(id, "company");
      navigate(`/projects?companyId=${id}`);
    })();
  };
  const handleRowClick = (params) => {
    if (params.field === "accountname") {
      handleProjectClick(params.row.companyid);
    }
    else if (params.field === "totalprojects") {
      handleCompanyClick(params.row.companyid);
    }
  };

  const processRowUpdate = (newRow, oldRow) => {
    const { id } = newRow;
    const editedFields = Object.keys(newRow).filter(
      (key) => newRow[key] !== oldRow[key]
    );
    if (editedFields.length > 0) {
      const updatedFields = {};

      editedFields.forEach((field) => {
        const backendField = fieldNameMapping[field];
        if (backendField) {
          updatedFields[backendField] = newRow[field];
        }
      });
      if (Object.keys(updatedFields).length > 0) {
        setEditFields((prev) => ({
          ...prev,
          [id]: {
            ...prev[id],
            ...updatedFields,
          },
        }));
      }
      setRows((prevRows) =>
        prevRows.map((row) =>
          row.id === id ? { ...row, ...newRow } : row
        )
      );
    }
    setHighlightedRows((prev) => ({
      ...prev,
      [id]: false,
    }));
    return newRow;
  };
  const CustomToolbar = () => {
    return (
      <Box
        className="custom-toolbar"
        sx={{
          position: 'absolute',
          top: '10px',
          left: '5px',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          p: 0.5,
        }}
      >
        <GridToolbarColumnsButton
          componentsProps={{
            menu: {
              sx: {
                height: "10px",
                width: '150px',
                fontSize: '12px',
                padding: '4px 8px',
              },
            },
          }}
          sx={{
            '& .MuiCheckbox-root': {
              color: 'red !important',
              height: '16px',
              width: '16px',
              padding: 0,
            },
            '& .Mui-checked': {
              color: 'red !important',
            },
          }}
        />
      </Box>
    );
  };
  useEffect(() => {
    document.body.style.overflow = filterPanelOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [filterPanelOpen]);
  const currentData = filteredRows?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  while (currentData?.length < itemsPerPage) {
    currentData?.push({});
  }
  let clientOptions;
  useEffect(() => {
    const shouldFetchWithFiltersClient =
      clientFilters.billingCountry?.length > 0 ||
      clientFilters.projectsCount?.length > 0 ||
      clientFilters.totalProjectCost?.length > 0 ||
      clientFilters.totalRnDCost?.length > 0;
    if (shouldFetchWithFiltersClient) {
      clientOptions = {
        ...(clientFilters.billingCountry && {
          billingCountry: clientFilters.billingCountry,
        }),
        ...(clientFilters.projectsCount && {
          minProjectsCount: clientFilters.projectsCount[0],
        }),
        ...(clientFilters.projectsCount && {
          maxProjectsCount: clientFilters.projectsCount[1],
        }),
        ...(clientFilters.totalProjectCost && {
          minTotalExpense: clientFilters.totalProjectCost[0],
        }),
        ...(clientFilters.totalProjectCost && {
          maxTotalExpense: clientFilters.totalProjectCost[1],
        }),
        ...(clientFilters.totalRnDCost && {
          minTotalRnDExpense: clientFilters.totalRnDCost[0],
        }),
        ...(clientFilters.totalRnDCost && {
          maxTotalRnDExpense: clientFilters.totalRnDCost[1],
        }),
      };
    }
  }, [clientFilters]);

  const totalPages = Math.ceil(data?.length / itemsPerPage);

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeItemsPerPage = (items) => {
    setItemsPerPage(items);
  };

  const handleChangeRowsPerPage = (event) => {
    setItemsPerPage(parseInt(event.target.value, 10));
    setCurrentPage(0);
  };

  const handleUploadClick = () => {
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const handleSearch = (input) => {
    setSearch(input);
  };

  const handleSelectedHeaderItem = (item) => {
    // setCurrentState(item);
  };

  useEffect(() => {
    fetchClientList();
    // setCurrentState(
    //   pinnedObject?.TIMESHEETS === "RV" ? "Recently Viewed" : "All Timesheets"
    // );
  }, [Authorization_header]);

  useEffect(() => {
    const updatedPinStates = {
      "All Accounts": (!pinnedObject || !pinnedObject.CLNT || pinnedObject.CLNT === "ALL"),
      "Recently Viewed": pinnedObject.CLNT === "RV",
    };
    setPinStates(updatedPinStates);
  }, [pinnedObject.CLNT]);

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

      const allFalse = !newState["All Accounts"] && !newState["Recently Viewed"];
      if (allFalse) {
        newState["All Accounts"] = true;
      }

      return newState;
    });
  };

  const updatePinState = async (newState) => {
    const newPinnedObject = {
      ...pinnedObject,
      CLNT: newState,
    };

    const pinString = Object.entries(newPinnedObject)
      .map(([key, value]) => `${key}:${value}`)
      .join("|");

    const config = {
      method: "put",
      url: `${BaseURL}/api/v1/users/${localStorage.getItem(
        "userid"
      )}/edit-user`,
      headers: { "Content-Type": "application/json", 'Authorization': `Bearer ${token_obj?.accessToken}` },
      data: JSON.stringify({ pin: pinString }),
    };

    try {
      await axios.request(config);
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
      const newStateValue = newState === "All Accounts" ? "ALL" : "RV";

      updatePinState(newStateValue)
        .then(() => {
        })
        .catch((error) => {
          console.error("Failed to update pin state:", error);
        });
    }
  }, [pinStates]);

  const handleFilterClick = () => {
    setFilterClicked(!filterClicked);
    setFilterPanelOpen(!filterPanelOpen);
    setFilterPanelOpen(!filterPanelOpen);
  };

  const handleFilterPanelClose = () => {
    setFilterPanelOpen(false);
    setTimeout(() => {
      setFilterPanelOpen(false);
      setFilterClicked(false);
    }, 0);
  };

  const handleFilterClose = () => {
    setFilterPanelOpen(false);
  };

  const countActiveFilters = (sendInteractions) => {
    let count = 0;

    if (clientFilters?.company?.length > 0 && clientFilters.company[0] !== "ALL") count += 1;
    if (clientFilters?.sendInteractions?.length > 0) count += 1;
    if (clientFilters?.billingCountry?.length > 0) count += 1;
    if (clientFilters?.phones?.some(phone => phone !== "")) count += 1;
    if (clientFilters?.primaryContacts?.some(contact => contact !== "")) count += 1;
    if (clientFilters?.projectsCount?.some(count => count > 0)) count += 1;
    if (clientFilters?.totalProjectCost?.some(cost => cost > 0)) count += 1;
    if (clientFilters?.totalRnDCost?.some(cost => cost > 0)) count += 1;
    if (clientFilters?.emails?.some(email => email !== "")) count += 1;
    if (sendInteractions === 1) {
      count += 1;
    }

    return count;
  };
  return (
    <>
      {filterPanelOpen && <div style={styleConstants.overlay} />}

      <Box
        sx={{
          opacity: filterPanelOpen ? 15 : 1,
          transition: 'opacity 0.3s ease-in-out',
        }}
      >
        <TableIntro
          heading={(!pinnedObject || !pinnedObject?.CLNT || pinnedObject?.CLNT?.toUpperCase() === "ALL") ? "All Accounts" : "Recently Viewed"}
          btnName={"New Account"}
          page={"company"}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          totalItems={filteredRows?.length || 0}
          onUploadClick={handleUploadClick}
          onSearch={handleSearch}
          latestUpdateTime={latestUpdateTime}
          items={["All Accounts", "Recently Viewed"]}
          onApplyFilters={onApplyFilters}
          appliedFilters={appliedFilters}
          createPermission={useHasAccessToFeature("F005", "P000000007")}
          searchPermission={useHasAccessToFeature("F005", "P000000009")}
          onSelectedItem={handleSelectedHeaderItem}
        />
        <CompanyModal
          open={modalOpen}
          handleClose={handleModalClose}
          getData={getData}
        />
        {/* <CustomPagination
          currentPage={currentPage}
          totalPages={totalPages}
          changePage={handleChangePage}
          changeItemsPerPage={handleChangeItemsPerPage}
        /> */}
        <Box sx={{ display: "flex", pt: 0, pb: page === "activity" ? -1 : 0 }}>
          <Box sx={{ marginLeft: "9px", marginTop: "-75px", display: "flex", alignItems: "center" }}>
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
            open={filterPanelOpen}
            onClose={handleFilterPanelClose}
            sx={{
              width: '300px',
              flexShrink: 0,
            }}
            variant="persistent"
          >
            {/* <AccountFilters /> */}
            {filterPanelOpen && (
              <AccountFilters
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
        <Box
          sx={{
            flexGrow: 1,
            marginLeft: filterPanelOpen ? '300px' : '0',
          }}
        >
          <TableContainer
            sx={{
              maxHeight: "75vh",
              // overflowY: "auto",
              position: 'relative',
              borderTopLeftRadius: "10px",
            }}>
            <div
              style={{
                ...headerCellStyle,
                textAlign: "center",
                width: "100%",
                height: "calc(101vh - 200px)",
              }}
            >
              <ThemeProvider theme={theme}>
                <DataGrid
                  columns={columns}
                  rows={filteredRows}
                  getRowId={(row) => row.companyId || row.id}
                  loading={false}
                  disableColumnResize={true}
                  processRowUpdate={processRowUpdate}
                  onCellClick={handleRowClick}
                  itemsPerPage={itemsPerPage}
                  experimentalFeatures={{ newEditingApi: true }}
                  slots={{
                    toolbar: CustomToolbar,
                  }}
                  density="compact"
                  sx={{
                    backgroundColor: "white",
                    "& .MuiDataGrid-columnHeader": {
                      position: "sticky",
                      left: 0,
                      zIndex: 1,
                      backgroundColor: "#ececec !important",
                      borderTop: "1px solid #ddd",
                      borderRight: "1px solid #ddd",
                    },
                    "& .MuiDataGrid-cell": {
                      backgroundColor: "white",
                      borderRight: "1px solid #ccc",
                    },
                    '& .MuiDataGrid-columnMenu': {
                      width: '150px',
                      fontSize: '12px',
                      '& .MuiMenuItem-root': {
                        padding: '6px 8px',
                      },
                    },
                    "& .MuiDataGrid-footerContainer": {
                      backgroundColor: "#ececec",
                      mt: "-10px"
                    },
                  }}
                />
              </ThemeProvider>
            </div>
            {/* <Table sx={{ minWidth: 650, borderBottomLeftRadius: "20px", }} aria-label="simple table">
              <TableHeader tableData={tableData} page="projects" />
              {!loading && <ProjectsTableBody
                data={currentData}
                currentPage={currentPageProjects}
                itemsPerPage={itemsPerPage}
                projectId={projectId}
                fetchProjects={fetchProjects}
                editFields={editFields}
              />
              }
            </Table> */}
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
                No accounts found.
              </div>
            )}
          </TableContainer>
          {/* <TableContainer
            sx={{
              maxHeight: "82vh",
              overflowY: "auto",
              borderTopLeftRadius: "20px",
            }}>
            <Table sx={{ minWidth: 60 }} aria-label="simple table">
              <TableHeader tableData={tableData} page="accounts" />
              {!loading && <CompanyTableBody
                filledRows={currentData}
                currentPage={currentPage}
                itemsPerPage={itemsPerPage}
              />}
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
            {currentData.length === 0 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "50px",
                  minHeight: "380px",
                }}
              >
                No Account found.
              </div>
            )}
          </TableContainer> */}
        </Box>
      </Box>

    </>
  );
}

export default CompanyTableStack;
