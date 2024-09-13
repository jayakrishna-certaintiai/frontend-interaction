
import React, { useContext, useEffect, useState } from "react";
import {
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import CloseIcon from "@mui/icons-material/Close";
import MenuTwoToneIcon from "@mui/icons-material/MenuTwoTone";
import { ClientContext } from "../../context/ClientContext";

const headerCellStyle = {
  fontSize: "13px",
  borderRight: "1px solid #ddd",
  whiteSpace: "nowrap",
  py: 1,
  textAlign: "left",
  position: "sticky",
  top: 0,
  zIndex: 1,
  backgroundColor: "#ececec",
};

const headerRowStyle = {
  backgroundColor: "rgba(64, 64, 64, 0.1)",
  position: "sticky",
  top: 0,
  zIndex: 1,
};

function TableHeader({ tableData, tableData2, page }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedColumn, setSelectedColumn] = useState(null);
  const [columnOptions, setColumnOptions] = useState({});
  const [sortField, setSortField] = useState(null); // Field to be sorted
  const [sortOrder, setSortOrder] = useState(null); // Sorting order, Asc or Dsc
  const {getAccountsSortParams} = useContext(ClientContext);


  useEffect(() => {
    console.log("sort order and sort field in tableHeader :", sortField, sortField);
    page === "accounts" && getAccountsSortParams({sortField, sortOrder});
  }, [sortField, sortOrder])

  const handleOpenMenu = (event, column) => {
    setAnchorEl(event.currentTarget);
    setSelectedColumn(column);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleOptionSelect = (option) => {
    // If option is "Rem", reset sortField and sortOrder
    if (option === "Rem") {
      setSortField(null);
      setSortOrder(null);
      setColumnOptions((prev) => ({
        ...prev,
        [selectedColumn]: null,
      }));
    } else {
      // Set sortField and sortOrder based on the selection and reset others
      setSortField(selectedColumn);
      setSortOrder(option.toLowerCase()); // "asc" or "dsc"
      setColumnOptions({ [selectedColumn]: option }); // Reset options for other columns
    }

    handleCloseMenu();
  };


  const getMenuItems = () => {
    const selectedOption = columnOptions[selectedColumn];

    if (selectedOption === "Asc") {
      return (
        <>
          <MenuItem onClick={() => handleOptionSelect("Dsc")}>
            <ListItemIcon>
              <ArrowDownwardIcon fontSize="small" sx={{fontSize: "15px"}} />
            </ListItemIcon >
            <ListItemText sx={{fontSize: "15px"}}>Dsc</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleOptionSelect("Rem")}>
            <ListItemIcon>
              <CloseIcon fontSize="small" sx={{fontSize: "15px"}} />
            </ListItemIcon>
            <ListItemText sx={{fontSize: "15px"}}>Rem</ListItemText>
          </MenuItem>
        </>
      );
    }

    if (selectedOption === "Dsc") {
      return (
        <>
          <MenuItem onClick={() => handleOptionSelect("Asc")}>
            <ListItemIcon>
              <ArrowUpwardIcon fontSize="small" sx={{fontSize: "15px"}} />
            </ListItemIcon>
            <ListItemText sx={{fontSize: "15px"}}>Asc</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleOptionSelect("Rem")}>
            <ListItemIcon sx={{fontSize: "15px"}}>
              <CloseIcon fontSize="small" sx={{fontSize: "15px"}} />
            </ListItemIcon>
            <ListItemText sx={{fontSize: "15px"}}>Rem</ListItemText>
          </MenuItem>
        </>
      );
    }

    return (
      <>
        <MenuItem onClick={() => handleOptionSelect("Asc")}>
          <ListItemIcon>
            <ArrowUpwardIcon fontSize="small" sx={{fontSize: "15px"}} />
          </ListItemIcon >
          <ListItemText sx={{fontSize: "15px"}}>Asc</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleOptionSelect("Dsc")}>
          <ListItemIcon>
            <ArrowDownwardIcon fontSize="small" sx={{fontSize: "15px"}} />
          </ListItemIcon>
          <ListItemText sx={{fontSize: "15px"}} >Dsc</ListItemText>
        </MenuItem>
      </>
    );
  };

  return (
    <>
      <TableHead>
        <TableRow sx={headerRowStyle}>
          {tableData?.columns?.map((column, index) => (
            <TableCell
              key={index}
              sx={{
                ...headerCellStyle,
                textAlign: index === 0 ? "left" : "center",
              }}
            >
              {column}
              <IconButton
                onClick={(event) => handleOpenMenu(event, column)}
                size="small"
              >
                <MenuTwoToneIcon />
              </IconButton>
            </TableCell>
          ))}
          {tableData2?.columns?.map((column, index) => (
            <TableCell
              key={index}
              sx={{
                ...headerCellStyle,
                textAlign: index === 0 ? "left" : "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              {column}
              <IconButton
                onClick={(event) => handleOpenMenu(event, column)}
                size="small"
              >
                <MoreVertIcon />
              </IconButton>
            </TableCell>
          ))}
        </TableRow>
      </TableHead>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        {getMenuItems()}
      </Menu>
    </>
  );
}

export default TableHeader;

