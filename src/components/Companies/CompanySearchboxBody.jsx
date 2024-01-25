import React, { useState, useEffect } from "react";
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
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [searchParams] = useSearchParams();
  const clientId = searchParams.get("clientId");
  // console.log("clientId: " , data);
  useEffect(() => {
    if (data && data?.length > 0) {
      const index = data?.findIndex(item => item?.companyId === clientId);
      
      setSelectedIndex(index !== -1 ? index : 0);

      if (onItemSelected) {
        onItemSelected(data?.[index !== -1 ? index : 0]);
      }
    }
  }, [data, clientId, onItemSelected]);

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
