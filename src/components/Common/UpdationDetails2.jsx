import React from 'react'
import { Box, Typography } from "@mui/material";

const styles = {
    updateInfo: {
      color: "#9F9F9F",
      fontSize: "12px",
    },
    boxStyle: { display: "flex", justifyContent: "space-between" }
  };

function UpdationDetails2({items}) {
  return (
    <>
        <Box sx={styles.boxStyle}>
          <Box>
            <Typography sx={styles.updateInfo}>
              {items && `${items} items \u2022`} Updated 3 minutes ago
            </Typography>
            <Typography sx={styles.updateInfo}>
              Updated by: Prabhu Balakrishnan
            </Typography>
          </Box>
        </Box>
    </>
  )
}

export default UpdationDetails2