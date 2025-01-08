import React, { useEffect, useRef, useState } from "react";
import { Box, Table, TableCell, TableContainer, ThemeProvider, Tooltip, Typography, createTheme } from "@mui/material";
import { DataGrid, GridToolbarColumnsButton } from "@mui/x-data-grid";
import StraightIcon from '@mui/icons-material/Straight';
import TechSummaryIcon from "../Cases/ProjectsTab/TechSummaryModal/TechSummaryIcon";
import TechSummaryModal from "../Cases/ProjectsTab/TechSummaryModal/TechSummaryModal";
import ContentModal from "./ContentModal";
import ContentIcon from "./ContentIcon";
const tableData = {
  columns: [
    "Sequence",
    "Type",
    "Contents",
    "QRE (%) - Score",
    "Date",
  ],
};
const styles = {
  cellStyle: {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "left",
    fontSize: "13px",
    py: 1,
  },
}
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
  page,
  projectId
}) {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filteredProjectTeam, setFilteredProjectTeam] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredRow, setFilteredRows] = useState([]);
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);
  const [showTechSummary, setShowTechSummary] = useState(false);
  const textFieldRef = useRef(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const fieldNameMapping = {
    sequence: "index",
    type: "type",
    date: "date",
    contents: "content",
    qrescore: "rd_score"
  };
  const handleTechSummaryClose = () => {
    setShowTechSummary(false);
  };
  const removeSpecialCharsAndLowerCase = (str) => {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "");
  };
  console.log("projectId", projectId);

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
      width: 255.,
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
        const isCentered = ["index", "date"].includes(params.field);
        const isRightAligned = params.field === "rd_score";
        const isRdScore = params.field === "rd_score";

        if (col === "Contents") {
          return (
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-evenly",
                alignItems: "center",
                width: "100%",
              }}
            >
              <ContentIcon
                sx={{ width: "10px", padding: 10, pb: "-10px" }}
                showTechSummary={showTechSummary}
                setShowTechSummary={setShowTechSummary}
              />
            </Box>
          );
        }

        return (
          <Box
            sx={{
              display: "flex",
              justifyContent: isCentered
                ? "center"
                : isRightAligned
                  ? "flex-end"
                  : "flex-start",
              alignItems: "center",
              height: "100%",
              width: "100%",
              padding: "0 10px",
              textOverflow: "ellipsis",
              overflow: "hidden",
              color: isRdScore ? "#FD5707" : "inherit",
            }}
          >
            {params.value || ""}
          </Box>
        );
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
      <ContentModal open={showTechSummary} textFieldRef={textFieldRef} handleClose={handleTechSummaryClose} projectId={projectId} />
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
                  // slots={{
                  //   toolbar: CustomToolbar,
                  // }}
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
