import React, { useState } from "react";
import { Select, MenuItem, Box, Typography } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";

function CustomPagination({ currentPage, totalPages, changePage, changeItemsPerPage }) {
  const [items, setItems] = useState(10);

  const itemsOnPage = [10, 25, 50, 100];

  const handlePrevClick = () => {
    if (currentPage > 1) changePage(currentPage - 1);
  };

  const handleNextClick = () => {
    if (currentPage < totalPages) changePage(currentPage + 1);
  };

  // Update the onChange handler for items per page
  const handleItemsChange = (e) => {
    const newItemsPerPage = Number(e.target.value); // Convert to Number if necessary
    setItems(newItemsPerPage); // Update local state
    changeItemsPerPage(newItemsPerPage); // Propagate the change to the parent component
  };

  return (
    <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", p:1}}>
      <Box>
        <span style={{fontSize:"15px"}}>Showing: </span>
        <Select
          value={items}
          onChange={handleItemsChange}
          //   sx={{ ...styles.inputBase, width: "200px", border: "none" }}
          sx={{border:"none", borderRadius:"20px", width:"80px", textAlign:"center", height:"35px",ml:1, mr:1}}
        >
          {itemsOnPage.map((options, index) => (
            <MenuItem value={options} key={index}>
              {options}
            </MenuItem>
          ))}
        </Select>
        <span style={{fontSize:"15px"}}>Items per page</span>
      </Box>
      <Box sx={{display:"flex", alignItems:"center"}}>
        <span style={{fontSize:"15px"}}>Page:</span>
        <ChevronLeftIcon sx={{borderRadius:"50%", backgroundColor:"#404040", color:"white", ml:1, mr:1}} onClick={handlePrevClick}/>
        <Typography sx={{p:0.5, border:"1px solid gray", borderRadius:"20px", width:"50px", textAlign:"center", fontSize:"15px", mr:1}}>{currentPage}</Typography>
        <span style={{fontSize:"15px"}}>of {totalPages}</span>
        <ChevronRightIcon sx={{borderRadius:"50%", backgroundColor:"#404040", color:"white", ml:1}} onClick={handleNextClick}/>
      </Box>
    </Box>
  );
}

export default CustomPagination;
