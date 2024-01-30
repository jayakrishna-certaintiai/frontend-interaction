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
  projectTypography: {
    fontWeight: 600,
    fontSize: "15px",
  },
  detailBox: {
    justifyContent: "space-between",
    display: "flex",
  },
  detailText: {
    fontSize: "15px",
  },
};

function SearchboxBody({ data, fieldMapping, onItemSelected, page }) {
  const [searchParams] = useSearchParams();
  const contactId = searchParams.get("contactId");
  const projectId = searchParams.get("projectId");
  const timesheetId = searchParams.get("timesheetId");
  const reconciliationId = searchParams.get("reconciliationId");
  
  const initialIndex = useMemo(() => {
    if (data && data?.length > 0) {
      switch (page) {
        case "contact":
          return data?.findIndex(item => item?.contactId === contactId) || 0;
        case "project":
          return data?.findIndex(item => item?.projectId === projectId) || 0;
        case "timesheet":
          return data?.findIndex(item => item?.timesheetId === timesheetId) || 0;
        case "reconciliations":
          return data?.findIndex(item => item?.reconcileId === reconciliationId) || 0;
        default:
          return 0;
      }
    }
    return 0;
  }, [data, contactId, projectId, timesheetId, reconciliationId, page]);

  const [selectedIndex, setSelectedIndex] = useState(initialIndex);

  useEffect(() => {
    setSelectedIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (data && data.length > 0 && selectedIndex >= 0 && onItemSelected) {
      onItemSelected(data[selectedIndex]);
    }
  }, [selectedIndex, onItemSelected, data]);

  // Handler for selection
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
          <Box sx={styles.detailBox}>
            {fieldMapping.Field1 && (
              <span style={styles.projectTypography}>
                {item[fieldMapping.Field1]?.substring(0,15) +
                  (page==="reconciliation" ? "..." : (item?.lastName ? " " + item.lastName : ""))}
              </span>
            )}
            {!(page==="project") && fieldMapping.Field2 && (
              <span style={styles.detailText}>
                {item[fieldMapping.Field2] +
                  (page === "reconciliation" ? " hours" : "")}
              </span>
            )}
            {page==="project" && <span style={styles.detailText}>{""}</span>}
            {!fieldMapping.Field2 && (
              <span style={styles.detailText}>
                {item?.month && item?.year
                  ? item?.month?.substring(0, 3) + " " + item?.year
                  : ""}
              </span>
            )}
          </Box>
          {fieldMapping.Field3 && (
            <Typography sx={styles.detailText}>
              {item[fieldMapping.Field3] || ""}
            </Typography>
          )}
          <Typography sx={styles.detailText}>
            {item[fieldMapping.Field0] || ""}
          </Typography>
        </Box>
      ))}
    </>
  );
}

export default SearchboxBody;
