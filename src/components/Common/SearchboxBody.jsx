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
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchParams] = useSearchParams();
  const contactId = searchParams.get("contactId");
  const projectId = searchParams.get("projectId");
  const timesheetId = searchParams.get("timesheetId");
  const reconciliationId = searchParams.get("reconciliationId");
  
  useEffect(() => {
    if (data && data?.length > 0) {
      let index = -1;

      if (page === "contact") {
        index = data?.findIndex(item => item?.contactId === contactId);
      } else if (page === "project") {
        index = data?.findIndex(item => item?.projectId === projectId);
      } else if (page === "timesheet") {
        index = data?.findIndex(item => item?.timesheetId === timesheetId);
      } else if (page === "reconciliations") {
        index = data?.findIndex(item => item?.reconcileId === reconciliationId);
      }

      setSelectedIndex(index !== -1 ? index : 0);

      if (onItemSelected) {
        onItemSelected(data?.[index !== -1 ? index : 0]);
      }
    }
  }, [data, contactId, projectId, timesheetId, reconciliationId, onItemSelected, page]);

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
          <Box sx={styles.detailBox}>
            {fieldMapping.Field1 && (
              <span style={styles.projectTypography}>
                {item[fieldMapping.Field1] +
                  (item?.lastName ? " " + item.lastName : "")}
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
              {item[fieldMapping.Field3]}
            </Typography>
          )}
          <Typography sx={styles.detailText}>
            {item[fieldMapping.Field0]}
          </Typography>
        </Box>
      ))}
    </>
  );
}

export default SearchboxBody;
