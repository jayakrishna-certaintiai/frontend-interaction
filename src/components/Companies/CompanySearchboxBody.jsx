import React from 'react';
import { Box, Typography } from "@mui/material";

const styles = {
  itemBox: (index) => ({
    display: "flex",
    flexDirection: "column",
    p: 1,
    backgroundColor: index === 0 ? "rgba(0, 163, 152, 0.1)" : "white",
    borderBottom: "1px solid #E4E4E4"
  }),
  companyTypography: {
    fontWeight: 600
  },
  detailBox: {
    justifyContent: "space-between",
    display: "flex"
  },
  detailText: {
    fontSize: "17px"
  }
};

function CompanySearchboxBody({ data, fieldMapping }) {
  return (
    <>
      {data.map((item, index) => (
        <Box sx={styles.itemBox(index)} key={item.id}>
          <Typography sx={styles.companyTypography}>
            {item[fieldMapping.Field0] || 'N/A'}
          </Typography>
          <Box sx={styles.detailBox}>
            <span style={styles.detailText}>
              {item[fieldMapping.Field1] || 'N/A'}
            </span>
            <span style={styles.detailText}>
              {item[fieldMapping.Field2] || 'N/A'}
            </span>
          </Box>
        </Box>
      ))}
    </>
  );
}

export default CompanySearchboxBody;
