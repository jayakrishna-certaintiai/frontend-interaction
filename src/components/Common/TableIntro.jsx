import React, { useContext, useState } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { GiPin } from "react-icons/gi";
import AddIcon from "@mui/icons-material/Add";
import { HiFilter } from "react-icons/hi";
import SearchIcon from "@mui/icons-material/Search";
import { GoDownload } from "react-icons/go";
import { GoUpload } from "react-icons/go";
import FilterPanel from "./FilterPanel";
import {
  Box,
  Button,
  Typography,
  Popover,
  List,
  InputBase,
  ListItem,
  ListItemText,
  InputAdornment,
} from "@mui/material";
import TableHeaderDropdown from "./TableHeaderDropdown";
import { DocumentContext } from "../../context/DocumentContext";

const styleConstants = {
  pinStyle: {
    borderRadius: "50%",
    border: "1px solid #00A398",
    padding: "5px",
    fontSize: "28px",
    color: "#00A398",
  },
  inputStyle: {
    borderRadius: "20px",
    width: "50%",
    height: "40px",
    border: "1px solid #9F9F9F",
    mr: 2,
  },
  searchIconStyle: {
    color: "#9F9F9F",
    ml: "3px",
    mr: "-3px",
    width: "20px",
    height: "20px",
  },
  filterDownloadStyle: {
    color: "white",
    borderRadius: "50%",
    backgroundColor: "#00A398",
    fontSize: "28px",
    padding: "5px",
    marginRight: "16px",
    cursor: "pointer",
  },
  titleStyle: {
    display: "flex",
    alignItems: "center",
    fontSize: "25px",
    color: "#404040",
    ml: 2,
    fontWeight: 600,
    cursor: "pointer",
  },
  subTitleStyle: {
    fontSize: "13px",
    color: "#9F9F9F",
    ml: 2,
  },
  newCompanyButtonStyle: {
    textTransform: "capitalize",
    borderRadius: "20px",
    backgroundColor: "#00A398",
    mr: 2,
    "&:hover": {
      backgroundColor: "#00A398",
    },
  },
  iconStyle: { fontSize: "17px", marginRight: "3px" },
};

function TableIntro({
  heading,
  btnName,
  page,
  onUploadClick,
  totalItems,
  currentPage,
  itemsPerPage,
  onSearch,
  latestUpdateTime,
  items,
  documentClientData,
  documentType,
  onApplyFilters,
  appliedFilters = "",
}) {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(startItem + itemsPerPage - 1, totalItems);
  const {
    setDocFilterState,
    triggerClearFilters,
    isFilterApplied,
    setIsFilterApplied,
  } = useContext(DocumentContext);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedItem, setSelectedItem] = useState(heading);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);

  const handleFilterClick = () => {
    setFilterPanelOpen(!filterPanelOpen);
  };

  const handleFilterClose = () => {
    setFilterPanelOpen(false);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuItemClick = (selectedItem) => {
    setSelectedItem(selectedItem);
    console.log("Selected Item:", selectedItem);
    handleClose();
  };

  const handleSearchInputChange = (event) => {
    onSearch(event.target.value);
  };

  const clearFilters = () => {
    setDocFilterState({
      companyId: [],
      projectId: "",
      document: "",
      company: "",
      project: "",
    });
    onApplyFilters({});
    triggerClearFilters();
    setIsFilterApplied(false);
  };

  const formatFilters = (filters) => {
    if (!filters) return "";

    return Object?.entries(filters)
      ?.filter(([key, value]) => value !== "")
      ?.map(([key, value]) => {
        const friendlyKey = key?.replace(/([A-Z])/g, " $1")?.trim();
        return `${friendlyKey} (${value})`;
      })
      ?.join(", ");
  };

  console.log("applied filters:", appliedFilters);
  return (
    <>
      <Box sx={{ display: "flex", pt: 1, pb: page === "activity" ? 1 : 0 }}>
        <Box sx={{ flex: 1, display: "flex" }}>
          <Typography
            sx={styleConstants.titleStyle}
            onClick={
              page !== "alerts" && page !== "document" ? handleClick : undefined
            }
          >
            {selectedItem}{" "}
            {!(page === "alerts" || page === "document") && (
              <>
                <KeyboardArrowDownIcon
                  sx={{ fontSize: "17px", ml: 0.5, mr: 1 }}
                />
                <GiPin style={styleConstants.pinStyle} />
              </>
            )}
          </Typography>

          <TableHeaderDropdown
            open={Boolean(anchorEl)}
            onClose={handleClose}
            anchorEl={anchorEl}
            items={items}
            handleMenuItemClick={handleMenuItemClick}
          />
        </Box>
        {!(page === "reconciliation") && <Box sx={{ flex: 1 }}></Box>}
        <Box
          sx={{
            flex: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          {!(page === "reconciliation" || page === "alerts") && (
            <Button
              variant="contained"
              sx={styleConstants.newCompanyButtonStyle}
              onClick={onUploadClick}
            >
              {(page === "company" ||
                page === "project" ||
                page === "contact" ||
                page === "portfolio") && (
                <AddIcon style={styleConstants.iconStyle} />
              )}{" "}
              {(page === "timesheet" || page === "document") && (
                <GoUpload style={styleConstants.iconStyle} />
              )}{" "}
              {btnName}
            </Button>
          )}
          <InputBase
            type="text"
            placeholder="Search..."
            onChange={handleSearchInputChange}
            startAdornment={
              <InputAdornment position="start">
                <SearchIcon sx={styleConstants.searchIconStyle} />
              </InputAdornment>
            }
            sx={styleConstants.inputStyle}
          />
          <HiFilter
            style={{
              ...styleConstants.filterDownloadStyle,
              marginRight: "16px",
            }}
            onClick={handleFilterClick}
          />
          {/* <GoDownload style={styleConstants.filterDownloadStyle} /> */}
        </Box>
        {filterPanelOpen && (
          <FilterPanel
            handleClose={handleFilterClose}
            open={filterPanelOpen}
            page={page}
            documentClientData={documentClientData}
            documentType={documentType}
            onApplyFilters={onApplyFilters}
          />
        )}
      </Box>
      {page !== "activity" && (
        <Typography sx={styleConstants.subTitleStyle}>
          {startItem} - {endItem} of {totalItems} items &bull; Updated{" "}
          {latestUpdateTime}{" "}
          {appliedFilters !== "" && isFilterApplied && (
            <>
              &bull; Filtered By {formatFilters(appliedFilters)}
              <span
                style={{
                  color: "#FD5707",
                  fontSize: "13px",
                  marginLeft: "5px",
                  fontWeight: "500",
                  textDecoration: "underline",
                  cursor: "pointer",
                }}
                onClick={clearFilters}
              >
                Clear Filters
              </span>
            </>
          )}
        </Typography>
      )}
    </>
  );
}

export default TableIntro;
