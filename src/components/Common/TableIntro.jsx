import React from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { GiPin } from "react-icons/gi";
import AddIcon from "@mui/icons-material/Add";
import { HiFilter } from "react-icons/hi";
import SearchIcon from "@mui/icons-material/Search";
import { GoDownload } from "react-icons/go";
import { GoUpload } from "react-icons/go";

import {
  Box,
  Button,
  Typography,
  InputBase,
  InputAdornment,
} from "@mui/material";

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
    },
    titleStyle: {
      display: "flex",
      alignItems: "center",
      fontSize: "25px",
      color: "#404040",
      ml: 2,
      fontWeight: 600,
      mt: 1,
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
      "&:hover":{
      backgroundColor: "#00A398",
      }
    },
    iconStyle:{fontSize:"17px", marginRight:"3px"}
  };

  
function TableIntro({ heading, btnName, page, onUploadClick, totalItems, currentPage, itemsPerPage }) {

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(startItem + itemsPerPage - 1, totalItems);

  return (
    <>
      <Box sx={{ display: "flex" }}>
        <Box sx={{ flex: 1, display: "flex" }}>
          <Typography sx={styleConstants.titleStyle}>
            {heading}{" "}
            <KeyboardArrowDownIcon sx={{ fontSize: "17px", ml: 0.5, mr: 1 }} />
            <GiPin style={styleConstants.pinStyle} />
          </Typography>
        </Box>
        <Box sx={{ flex: 1 }}></Box>
        <Box sx={{ flex: 2, display: "flex", alignItems: "center", justifyContent:"flex-end" }}>
          <Button variant="contained" sx={styleConstants.newCompanyButtonStyle} onClick={onUploadClick}>
            {(page==="company" || page==="project" || page==="contact") && <AddIcon style={styleConstants.iconStyle}/>} {page==="timesheet" && <GoUpload style={styleConstants.iconStyle}/>} {btnName}
          </Button>
          <InputBase
            type="text"
            placeholder="Search..."
            startAdornment={
              <InputAdornment position="start">
                <SearchIcon sx={styleConstants.searchIconStyle} />
              </InputAdornment>
            }
            sx={styleConstants.inputStyle}
          />
          <HiFilter style={{ ...styleConstants.filterDownloadStyle, marginRight: "16px" }} />
          <GoDownload style={styleConstants.filterDownloadStyle} />
        </Box>
      </Box>
      <Typography sx={styleConstants.subTitleStyle}>
        {startItem} - {endItem} of {totalItems} items &bull; Updated 3 minutes ago
      </Typography>
    </>
  );
}

export default TableIntro;
