import { Box, Button, InputAdornment, InputLabel, TableContainer } from '@mui/material'
import React from 'react'
import SearchIcon from "@mui/icons-material/Search";

const styles = {
    inputBase: {
        borderRadius: "20px",
        height: "40px",
        border: "1px solid #E4E4E4",
        pl: 1,
        width: "200px",
    },
    label: {
        color: "#404040",
        fontSize: "14px",
        fontWeight: 600,
    },
    searchIconStyle: {
        color: "#9F9F9F",
        ml: "3px",
        mr: "-3px",
        width: "20px",
        height: "20px",
    },
}

const TechnicalSummaryListing = ({handleShowSummaryListing}) => {
    const [search, setSearch] = useState("");
    const handleSearch = (value) => {
        setSearch(value);
    }
  return (
    <Box>
        <Box sx={{borderTop: "1px solid #E4E4E4", p: 1, display: "flex", flexDirection: "column"}}>
            <Box sx={{px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.3rem 0.3rem"}}>
                <InputLabel sx={styles.label}>Technical Summary</InputLabel>
                <InputBase type="text" placeholders="search..." onChange={(e) => {handleSearch(e.target.value)}} startAdornment={<InputAdornment position='start'><SearchIcon sx={styles.searchIconStyle} /> </InputAdornment>} sx={{...styles.inputBase, width: "40%", alignItems: "right"}} />
            </Box>
           
        </Box>
        <Box>
            <TableContainer sx={{height: 300}}>
                <Table></Table>
            </TableContainer>
        </Box>
    </Box>
  )
}

export default TechnicalSummaryListing