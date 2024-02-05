import React from 'react'
import { Box, Button, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

const styles = {
    updateInfo: {
      color: "#9F9F9F",
      fontSize: "12px",
    },
    editButton: {
      borderRadius: "20px",
      backgroundColor: "#00A398",
      color: "white",
      textTransform: "capitalize",
      height: "30px",
      '&:hover':{backgroundColor:"#00A398"}
    },
    editIcon: {
      fontSize: "20px",
      mr: 1,
    },
  };

function UpdationDetails({handleEditClick}) {
  return (
    <>
        <Box sx={{ display: "flex", justifyContent: "space-between", p:1 }}>
          <Box>
            <Typography sx={styles.updateInfo}>
              Updated 3 minutes ago
            </Typography>
            <Typography sx={styles.updateInfo}>
              Updated by: Prabhu Balakrishnan
            </Typography>
          </Box>
          <Button
            variant="contained"
            sx={styles.editButton}
            onClick={handleEditClick}
          >
            <EditIcon sx={styles.editIcon} />
            Edit
          </Button>
        </Box>
    </>
  )
}

export default UpdationDetails