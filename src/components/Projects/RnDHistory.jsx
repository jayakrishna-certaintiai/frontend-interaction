import React, { useEffect, useState } from "react";
import { Box, Table, TableContainer, ThemeProvider, createTheme } from "@mui/material";
import { DataGrid, GridToolbarColumnsButton } from "@mui/x-data-grid";
import StraightIcon from '@mui/icons-material/Straight';
const tableData = {
  columns: [
    "Type",
    "Date",
    // "Contents",
    "R&D Score"
  ],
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
function RnDHistory({
  rndHistoryData,
  fetchRnDHistoryData,
  getTeamSortParams,
  page
}) {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filteredProjectTeam, setFilteredProjectTeam] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredRow, setFilteredRows] = useState([]);
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);

  const fieldNameMapping = {
    index: "code",
    type: "type",
    date: "date",
    // contents: "contents",
    rdscore: "rd_score"
  };
  console.log("fieldNameMapping", fieldNameMapping);

  const removeSpecialCharsAndLowerCase = (str) => {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "");
  };

  // console.log("rndHistoryData", rndHistoryData);

  const mappedRows = rndHistoryData?.length
    ? rndHistoryData.map((row, index) => {
      console.log("index", index);
      const mappedRow = {};
      Object.keys(fieldNameMapping).forEach((field) => {
        const mappedField = fieldNameMapping[field];
        mappedRow[field] = row[mappedField] || "";
      });
      mappedRow.id = row.index;
      return mappedRow;
    })
    : [];

  const [rows, setRows] = useState(mappedRows);
  // console.log("sortField", sortField);
  // console.log("sortOrder...", sortOrder);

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
    if (page === "project") {
      getTeamSortParams({ sortField, sortOrder });
      console.log("sortFieldvvv", sortField);
      const options = {
        sortField,
        sortOrder,
      };
      console.log("options", options);
      fetchRnDHistoryData(options);
    }
  }, [sortField, sortOrder, page]);

  const renderSortIcons = (column) => {
    const fieldName = removeSpecialCharsAndLowerCase(column);
    const mappedField = fieldNameMapping[fieldName];
    let upColor = "#404040";
    let downColor = "#404040";
    let upOpacity = 0.6;
    let downOpacity = 0.6;
    if (sortField === mappedField) {
      if (sortOrder === "asc") {
        upColor = "#FD5707";
        downColor = "#ccc";
        upOpacity = 1;
        downOpacity = 0.8;
      } else if (sortOrder === "dsc") {
        upColor = "#ccc";
        downColor = "#FD5707";
        upOpacity = 0.8;
        downOpacity = 1;
      }
    }

    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* <StraightIcon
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
        /> */}
      </Box>
    );
  };

  const sortRows = (rows) => {
    if (!Array.isArray(rows) || !sortField || !sortOrder) return rows || [];
    return [...rows].sort((a, b) => {
      const fieldA = a[sortField];
      const fieldB = b[sortField];
      if (fieldA < fieldB) return sortOrder === "asc" ? -1 : 1;
      if (fieldA > fieldB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  };

  useEffect(() => {
    const sortedRows = sortRows(rows);
    setRows(sortedRows);
  }, [sortField, sortOrder]);
  const getDynamicWidth = () => {
    const screenWidth = window.innerWidth;
    if (screenWidth > 1200) {
      return 400;
    } else if (screenWidth > 768) {
      return 250;
    } else {
      return 200;
    }
  };
  const columns = tableData.columns.map((col) => {
    const fieldName = removeSpecialCharsAndLowerCase(col);
    const mappedField = fieldNameMapping[fieldName];
    return {
      field: fieldName,
      headerName: col,
      width: getDynamicWidth(),
      sortable: false,
      headerAlign: 'center',
      renderHeader: () => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {col}
          {renderSortIcons(col)}
        </Box>
      ),
      renderCell: (params) => (
        <div>{params.value}</div>
      ),
    };
  });

  useEffect(() => {
    const filteredData = rndHistoryData?.filter(task => (
      task?.index?.toString()?.toLowerCase()?.includes(search?.toString()?.toLowerCase()) ||
      task?.firstName?.toString()?.trim()?.toLowerCase()?.includes(search?.toString()?.toLowerCase()) ||
      task?.lastName?.toString()?.trim()?.toLowerCase()?.includes(search?.toString()?.toLowerCase()) ||
      task?.employementType?.toString()?.toLowerCase().includes(search?.toString()?.toLowerCase()) ||
      task?.employeeTitle?.toString()?.toLowerCase().includes(search?.toString()?.toLowerCase()) ||
      task?.totalHours?.toString().toLowerCase().includes(search?.toString()?.toLowerCase()) ||
      task?.hourlyRate?.toString().toLowerCase().includes(search?.toString()?.toLowerCase()) ||
      task?.totalCost?.toString().toLowerCase().includes(search?.toString()?.toLowerCase()) ||
      task?.rndPotential?.toString().toLowerCase().includes(search?.toString()?.toLowerCase()) ||
      task?.rndCredits?.toString().toLowerCase().includes(search?.toString()?.toLowerCase()) ||
      task?.qreCost?.toString().toLowerCase().includes(search?.toString()?.toLowerCase())
    ));
    setFilteredRows(filteredData);
  }, [search, rndHistoryData]);


  useEffect(() => {
    if (filteredRow) {
      const filteredData = filteredRow?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
      setFilteredProjectTeam(filteredData);
    }
  }, [filteredRow, page, rowsPerPage]);

  useEffect(() => {
    if (filteredRow) {
      const filteredData = filteredRow?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
      setFilteredProjectTeam(filteredData);
    }
  }, [filteredRow, page, rowsPerPage]);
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
  return (
    <>
      <Box
        sx={{
          borderTop: "1px solid #E4E4E4",
          p: 1,
          flexGrow: 1,
          px: 2,
        }}
      >
        <TableContainer sx={{
          maxHeight: "82vh",
          overflowY: "auto",
          borderTopLeftRadius: "20px",
          height: 300,
          position: 'relative',
        }}>
          <Table stickyHeader aria-label="simple table">
            <div
              style={{
                ...headerCellStyle,
                textAlign: "center",
                width: "100%",
                height: "calc(58vh - 80px)",
              }}
            >
              <ThemeProvider theme={theme}>
                <DataGrid
                  columns={columns}
                  rows={mappedRows}
                  getRowId={(row) => row.index}
                  loading={false}
                  disableColumnResize={true}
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
                      width: '10px',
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
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default RnDHistory;
