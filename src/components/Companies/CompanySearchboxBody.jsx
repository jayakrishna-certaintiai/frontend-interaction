import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";

const styles = {
  itemBox: (isSelected) => ({
    display: "flex",
    flexDirection: "column",
    p: 1,
    backgroundColor: isSelected ? "rgba(0, 163, 152, 0.1)" : "white",
    borderBottom: "1px solid #E4E4E4",
    cursor: "pointer",
  }),
  companyTypography: {
    fontWeight: 600,
  },
  detailBox: {
    justifyContent: "space-between",
    display: "flex",
  },
  detailText: {
    fontSize: "13px",
  },
};

function CompanySearchboxBody({ data, fieldMapping, onItemSelected }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    // Call onItemSelected with the first item's data when the component mounts or data changes
    if (data && data.length > 0 && onItemSelected) {
      onItemSelected(data?.[selectedIndex]);
    }
  }, [data, selectedIndex, onItemSelected]);

  const handleSelect = (index) => {
    setSelectedIndex(index);
    if (onItemSelected) {
      onItemSelected(data?.[index]);
    }
  };

  return (
    <>
      {data?.map((item, index) => (
        <Box
          sx={styles.itemBox(selectedIndex === index)}
          key={index}
          onClick={() => handleSelect(index)}
        >
          <Typography sx={styles.companyTypography}>
            {item?.[fieldMapping.Field0] || "N/A"}
          </Typography>
          <Box sx={styles.detailBox}>
            <span style={styles.detailText}>
              {item?.[fieldMapping.Field1] || "N/A"}
            </span>
            <span style={styles.detailText}>
              {item?.[fieldMapping.Field2] || "N/A"}
            </span>
          </Box>
        </Box>
      ))}
    </>
  );
}

export default CompanySearchboxBody;
