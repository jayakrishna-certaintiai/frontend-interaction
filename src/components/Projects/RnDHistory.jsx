import React, { useEffect, useState } from "react";
import { Box, Table, TableContainer, ThemeProvider, Tooltip, Typography, createTheme } from "@mui/material";
import { DataGrid, GridToolbarColumnsButton } from "@mui/x-data-grid";
import StraightIcon from '@mui/icons-material/Straight';
const tableData = {
  columns: [
    "Index",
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
    index: "index",
    type: "type",
    date: "date",
    // contents: "content",
    rdscore: "rd_score"
  };

  const removeSpecialCharsAndLowerCase = (str) => {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "");
  };

  const mappedRows = rndHistoryData?.map((row, index) => ({
    id: `${row.type}-${row.date}`,
    index: index + 1,
    type: row.type || "",
    date: row.date || "",
    content: typeof row.content === "string"
      ? row.content
      : Object.values(row.content || {}).map(item => item.content).join("\n"),
    rd_score: row.rd_score || "",
  })) || [];

  const [rows, setRows] = useState(mappedRows);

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
      field: mappedField || fieldName,
      headerName: col,
      width: 305,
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
        </Box>
      ),
      renderCell: (params) => {
        if (col === "Contents") {
          return (
            <Tooltip
              title={
                <Box
                  sx={{
                    backgroundColor: "#ececec", // Set background to red
                    padding: "10px", // Add padding to make content more spacious
                    borderRadius: "4px", // Optional: add border radius for rounded corners
                    maxWidth: "300px",
                    width: "auto",
                  }}
                >
                  <Typography
                    sx={{
                      overflowY: "auto", // Allow scrolling if content overflows
                      whiteSpace: "normal", // Ensure text wraps properly
                      maxHeight: "150px",
                    }}
                  >
                    {params.value || ""}
                  </Typography>
                </Box>
              }
              arrow
              placement="top"
              PopperProps={{
                disableInteractive: true,
                modifiers: [
                  {
                    name: "offset",
                    options: {
                      offset: [0, 2],
                    },
                  },
                ],
              }}
            >
              <Typography>
                {params.value || ""}
              </Typography>
            </Tooltip>
          );
        }
        return <div>{params.value}</div>;
      },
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
