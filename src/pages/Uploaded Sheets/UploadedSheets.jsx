import { useContext, useEffect, useState } from "react";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { Badge, Box, createTheme, Paper, TableContainer, ThemeProvider, Typography, Tooltip } from "@mui/material";
import ProjectsTeamTableStack from "../../components/ProjectsTeams/ProjectsTeamTableStack";
import { ProjectTeammemberContext } from "../../context/ProjectTeammemberContext";
import TableIntro from "../../components/Common/TableIntro";
import { toast,Toaster } from "react-hot-toast";
import StraightIcon from '@mui/icons-material/Straight';
import { DataGrid, GridToolbarColumnsButton } from "@mui/x-data-grid";
import { postRecentlyViewed } from "../../utils/helper/PostRecentlyViewed";
import { areFiltersApplied } from "../../utils/helper/AreFiltersApplied";
import usePinnedData from "../../components/CustomHooks/usePinnedData";
import { useNavigate } from "react-router-dom";
import { HiFilter } from "react-icons/hi";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import { Authorization_header } from "../../utils/helper/Constant";
import uuid from "uuid";
// import toast, { Toaster } from "react-hot-toast";
// import { postRecentlyViewed } from "../../utils/helper/PostRecentlyViewed";



const tableData = {
  columns: [
    "Sheet ID", "Sheet Name", "Sheet Type", "Account Name", "Project ID", "Project Name",
    "Uploaded By", "Uploaded On", "Status", "Total Records", "Processed Records"
  ],
  rows: [{
    sheet_id: 1,
    sheet_name: "Sheet 1",
    account_name: "Account 1",
    project_code: 1,
    project_name: "Project 1",
    uploaded_by: "User 1",
    uploaded_on: "2021-10-01",
    status: "Active",
    Total_records: 10,
    processed_records: 5
  },
  { sheet_id: 2, sheet_name: "Sheet 2", account_name: "Account 2", project_code: 2, project_name: "Project 2", uploaded_by: "User 2", uploaded_on: "2021-10-02", status: "Inactive", Total_records: 20, processed_records: 10 },
  ]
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
  },
  tableContainerStyle: {
    borderLeft: "1px solid #E4E4E4",
  },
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

function UploadedSheets(page) {
  const [search, setSearch] = useState("");
  const [uploadedSheets, setUpoadedSheets] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredRows, setFilteredRows] = useState([]);
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const navigate = useNavigate();
  const { pinnedObject } = usePinnedData();
  const docFilterState = {};
  const [currentState, setCurrentState] = useState("All Uploaded Sheets");
  const [pinStates, setPinStates] = useState({
    "All Uploaded Sheets": false,
    "Recently Viewed": false,
  });
  const [itemsPerPage, setItemsPerPage] = useState(20);

  const loading = false;
  const fieldNameMapping = {
    sheetid: "sheet_id",
    sheetname: "sheet_name",
    accountname: "account_name",
    sheettype: "sheet_type",
    projectid: "project_code",
    projectname: "project_name",
    uploadedby: "uploaded_by",
    uploadedon: "uploaded_on",
    status: "status",
    totalrecords: "Total_records",
    processedrecords: "processed_records",
    accountid: "account_id",
    projectid: "project_id",
  };

  // const getSheetsSortParams = ({ sortField, sortOrder }) => { };

  const fetchSheets = async (options) => { 
    const url = `${BaseURL}/api/v1/sheets/get-upload-sheets`;
    const response = await axios.get(url, Authorization_header());
    console.log("response", response?.data?.data);
    setUpoadedSheets(response?.data?.data);
  };

  const removeSpecialCharsAndLowerCase = (str) => {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "");
  };

  useEffect(() => {
    if (Array.isArray(uploadedSheets)) {
      const mappedRows = uploadedSheets.map((row) => {
        const mappedRow = {};
        Object.keys(fieldNameMapping).forEach((field) => {
          const mappedField = fieldNameMapping[field];
          if (mappedField === "uploaded_on") {
            const rawDate = row[mappedField];
            mappedRow[field] = rawDate
              ? rawDate.replaceAll("Z", "").replaceAll("T", " ")
              : "";
          } else {
            mappedRow[field] = row[mappedField] || "";
          }
        });
        mappedRow.id = row.sheet_id || `generated-id-${row.sheet_id}`;
        return mappedRow;
      });
      if (search) {
        const lowerCaseSearch = search.toLowerCase();
        const filteredData = mappedRows.filter((row) =>
          Object.values(row)
            .filter(Boolean)
            .some((value) =>
              removeSpecialCharsAndLowerCase(value.toString()).includes(removeSpecialCharsAndLowerCase(lowerCaseSearch))
            )
        );
        setFilteredRows(filteredData.length > 0 ? filteredData : []);
      } else {
        setFilteredRows(mappedRows);
      }
    } else {
      setFilteredRows([]);
    }
  }, [uploadedSheets, search]);

  const mappedRows = Array.isArray(filteredRows)
    ? filteredRows.map((row) => {
      const mappedRow = {};
      Object.keys(fieldNameMapping).forEach((field) => {
        const mappedField = fieldNameMapping[field];
        mappedRow[field] = row[mappedField] || "";
        console.log("mappedRow", mappedRow);
        console.log("mappedField", mappedField);
      });
      mappedRow.id = row.documentid;
      return mappedRow;
    })
    : [];

    console.log("mappedRows", mappedRows);

  const [rows, setRows] = useState(mappedRows);

  const handleColumnClick = (col) => {
    console.log("column name :",col);
    const fieldName = removeSpecialCharsAndLowerCase(col);
    console.log("fieldName", fieldName);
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
    if (Object.keys(page).length === 0) {
      // getSheetsSortParams({ sortField, sortOrder });
      console.log("getSheetsSortParams", sortField, ": ", sortOrder);

      const options = {
        sortField,
        sortOrder,
      };
      console.log("options", options);

      fetchSheets(options);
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

  const columns = tableData.columns.map((col) => {
    const fieldName = removeSpecialCharsAndLowerCase(col);
    const mappedField = fieldNameMapping[fieldName];
    const isCentered = ["sheet id", "project id", "uploadedOn", "status"].includes(fieldName);
    const isRightAligned = ["total records", "processed records"].includes(fieldName);
    const alignmentStyle = isCentered
      ? { justifyContent: "center", textAlign: "center" }
      : isRightAligned
        ? { justifyContent: "flex-end", textAlign: "right" }
        : { justifyContent: "flex-start", textAlign: "left" };

    return {
      field: fieldName,
      headerName: col,
      width: 270,
      sortable: false,
      headerAlign: "center",
      renderHeader: () => (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {col}
          {renderSortIcons(col, mappedField)}
        </Box>
      ),
      renderCell: (params) => {
        const handleDownloadClick = async (documentName) => {
          console.log("documentName", documentName);
          setDownloaded(true);
          // await downloadDocument(documentName);
        };
        // console.log("data", documents);

        let displayValue = params.value;
        if (fieldName === "qrepotential" && displayValue !== "") {
          displayValue = parseFloat(displayValue).toFixed(2);
        }
        if (fieldName === "account") {
          return (
            <Typography
              className="value-text"
              sx={{
                textDecoration: "underline",
                color: "#00A398",
                fontSize: "13px",
                lineHeight: 2.5,
                padding: "0 10px",
              }}
              title={params.value}
            >
              {params.value}
            </Typography>
          );
        }
        const isSpecialField = fieldName === "documentname";
        return (
          <Typography
            className="value-text"
            sx={{
              display: "flex",
              alignItems: "center",
              height: "100%",
              width: "100%",
              padding: "0 10px",
              textOverflow: "ellipsis",
              overflow: "hidden",
              fontSize: "13px",
              lineHeight: 2.5,
              marginBottom: "0",
              color: isSpecialField ? "#00A398" : "inherit",
              textDecoration: isSpecialField ? "underline" : "none",
              ...alignmentStyle,
            }}
            title={displayValue}
          >
            {/* {isSpecialField && (
              console.log("params.row.blobName", params.row.blobname),
              <Tooltip title={downloaded ? "Downloaded!" : "Download"}>
                <CloudDownloadOutlinedIcon
                  style={{
                    fontSize: "20px",
                    marginRight: "5px",
                    marginLeft: "-5px",
                    color: "#00A398",
                    cursor: "pointer",
                  }}
                  onClick={() => handleDownloadClick(params.row.blobname)}
                />
              </Tooltip>
            )}
            {displayValue}*/}
          </Typography>
        );
      },
    };
  });

  console.log("sortParams, sortField, sortOrder", sortField, sortOrder);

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

  const isUpload = useHasAccessToFeature("F029", "P000000002");
  const isSearch = useHasAccessToFeature("F029", "P000000009");

  const handleCompanyClick = (companyId) => {
    (async () => {
      await postRecentlyViewed(companyId, "company");
      navigate(`/accounts/info?companyId=${encodeURIComponent(companyId)}`);
    })();
  };

  const handleProjectsClick = (projectId) => {
    (async () => {
      await postRecentlyViewed(projectId, "project");
      navigate(`/projects/info?projectId=${encodeURIComponent(projectId)}`);
    })();
  }

  const handleRowClick = (params) => {
    if (params.field === "account") {
      handleCompanyClick(params.row.companyid);
    } else if (params.field === "project") {
      handleProjectsClick(params.row.projectid);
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
      setRows((prevRows) =>
        prevRows.map((row) =>
          row.id === id ? { ...row, ...newRow } : row
        )
      );
    }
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

  const handleFilterClick = () => {
    console.log("Filter Clicked");
    // setFilterPanelOpen(!filterPanelOpen);
    // if (!filterPanelOpen) {
    //   setFilterPanelOpen(true);
    // }
  };

  const fetchDocuments = (filters) => { };

  const handleFilterPanelClose = () => {
    setFilterPanelOpen(false);
    // setFilterPanelOpen(false);
  };
  const appliedFilters = {
    Clients: docFilterState.company,
    Projects: docFilterState.project,
    DocumentType: docFilterState.document,
    SortField: docFilterState.sortField,
    SortOrder: docFilterState.sortOrder
  };

  const applyFiltersAndFetch = (filters) => {
    if (areFiltersApplied(appliedFilters) || filters?.sortField || filters?.sortOrder) {
      fetchDocuments(filters);
    } else {
      fetchDocuments();
      toast.error("Please select at least one filter.");
    }
  };

  const handleSelectedHeaderItem = (item) => {
    setCurrentState(item);
  };

  useEffect(() => {
    const updatedPinStates = {
      // "All Uploaded Sheets": pinnedObject.DOCUMENTS === "ALL",
      "All Uploaded Sheets": pinnedObject.DOCUMENTS === "ALL",
      "Recently Viewed": pinnedObject.DOCUMENTS === "RV",
    };
    setPinStates(updatedPinStates);
  }, [pinnedObject.DOCUMENTS]);

  let currentData = filteredRows?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  console.log("filteredRows", filteredRows);
  

  const placeholderRow = {};
  while (currentData?.length < itemsPerPage) {
    currentData.push(placeholderRow);
  }

  const countActiveFilters = () => {
    let count = 0;

    if (docFilterState?.company?.length > 0 && docFilterState.company[0] !== "ALL") count += 1;
    if (docFilterState?.documentType?.length > 0) count += 1;
    if (docFilterState?.status?.some(phone => phone !== "")) count += 1;
    if (Array.isArray(docFilterState.uploadedBy) && docFilterState.uploadedBy.some(u => u !== "")) {
      count += 1;
    }
    return count;
  };

  

  const handleSearch = (input) => {
    setSearch(input);
  };

  const handleUploadClick = () => {
    console.log("Upload Clicked");
  };


  return (
    <>
      <Box sx={{ transition: 'opacity 0.3s ease-in-out' }}>
        {useHasAccessToFeature("F029", "P000000008") && (
          <Paper sx={{
            display: "flex",
            width: "98.5%",
            mx: "auto",
            mt: 1,
            flexDirection: "column",
            borderRadius: "20px",
            mb: 3,
            boxShadow: "0px 3px 6px #0000001F",
          }}>
            <TableIntro
              heading={"All Uploaded Sheets"}
              // btnName={"upload"}
              page={"upload-sheet"}
              totalItems={filteredRows?.length || 0}
              currentPage={currentPage}
              itemsPerPage={itemsPerPage}
              onUploadClick={handleUploadClick}
              onSearch={handleSearch}
              // latestUpdateTime={latestUpdateTime?.difference}
              onApplyFilters={applyFiltersAndFetch}
              appliedFilters={appliedFilters}
              createPermission={isUpload}
              searchPermission={isSearch}
              onSelectedItem={handleSelectedHeaderItem}
            />
            <Box sx={{ display: "flex", pt: 0, pb: page === "activity" ? -1 : 0 }}>
              <Box sx={{ marginLeft: "9px", marginTop: "-70px", display: "flex", alignItems: "center" }}>
                {!(page === "activity") && (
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

            </Box>
            <Box
              sx={{
                flexGrow: 1,
                marginLeft: filterPanelOpen ? '300px' : '0',
                mt: "20px"
              }}>
              <TableContainer
                sx={{
                  maxHeight: "82vh",
                  overflowY: "auto",
                  borderTopLeftRadius: "20px",
                }}
              >
                <div style={{
                  ...headerCellStyle,
                  textAlign: "center",
                  width: "100%",
                  height: "calc(101vh - 200px)",
                }}>
                  <ThemeProvider theme={theme}>
                    <DataGrid
                      columns={columns}
                      rows={filteredRows}
                      getRowId={(row) => {
                        const id = row.sheetid;
                        return id;
                      }}
                      loading={false}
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
              </TableContainer>
            </Box>
          </Paper>
        )}
        <Toaster />
      </Box>
    </>
  );
}

export default UploadedSheets;