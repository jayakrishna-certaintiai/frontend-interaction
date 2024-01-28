import React, { useState, useEffect, useMemo } from "react";
import { Box, Typography } from "@mui/material";
import { useSearchParams } from "react-router-dom";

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
  const [searchParams] = useSearchParams();
  const clientId = searchParams.get("clientId");

  // Use useMemo for initial index
  const initialIndex = useMemo(() => {
    if (data && data?.length > 0) {
      return data?.findIndex(item => item?.companyId === clientId) || 0;
    }
    return 0;
  }, [data, clientId]);

  const [selectedIndex, setSelectedIndex] = useState(initialIndex);

  // Update selectedIndex when initialIndex changes
  useEffect(() => {
    setSelectedIndex(initialIndex);
  }, [initialIndex]);

  // Handle initial and updated selections
  useEffect(() => {
    if (data && data?.length > 0 && selectedIndex >= 0 && onItemSelected) {
      onItemSelected(data[selectedIndex]);
    }
  }, [selectedIndex, onItemSelected, data]);

  const handleSelect = (index) => {
    setSelectedIndex(index);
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
            {item[fieldMapping.Field0] || "N/A"}
          </Typography>
          <Box sx={styles.detailBox}>
            <span style={styles.detailText}>
              {item[fieldMapping.Field1] || "N/A"}
            </span>
            <span style={styles.detailText}>
              {item[fieldMapping.Field2] || "N/A"}
            </span>
          </Box>
        </Box>
      ))}
    </>
  );
}

export default CompanySearchboxBody;
