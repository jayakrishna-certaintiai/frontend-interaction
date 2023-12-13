import React from 'react'
import { Box, Typography } from "@mui/material";

const styles = {
    itemBox: (index) => ({
      display: "flex",
      flexDirection: "column",
      p: 1,
      backgroundColor: index === 0 ? "rgba(0, 163, 152, 0.1)" : "white",
      borderBottom: "1px solid #E4E4E4"
    }),
    projectTypography: {
      fontWeight: 600,
      fontSize:"15px"
    },
    detailBox: {
      justifyContent: "space-between",
      display: "flex"
    },
    detailText: {
      fontSize: "15px"
    }
  };

function ProjectsSearchboxBody({data}) {
  return (
    <>
        {data.map((item, index) => (
        <Box
          sx={styles.itemBox(index)}
          key={item.id}
        >
          <Box sx={styles.detailBox}>
            <span style={styles.projectTypography}>{item.projectID}</span>
            <span style={styles.detailText}>{item.name}</span>
          </Box>
          <Typography sx={styles.detailText}>{item.projectName}</Typography>
          <Typography sx={styles.detailText}>{item.company}</Typography>
        </Box>
      ))}
    </>
  )
}

export default ProjectsSearchboxBody