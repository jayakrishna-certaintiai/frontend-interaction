import { Box } from "@mui/material";
import React from "react";
import { DateRange } from "react-date-range";

function DateRangeFilter({ dateRange, onChange }) {
  return (
    <Box
      sx={{
        position: "absolute",
        top: "59%",
        left: "60%",
        transform: "translate(-50%, -50%)",
        width: 380,
        bgcolor: "#fff",
        border: "none",
        boxShadow: "0px 3px 25px #00000080",
        borderRadius: "5px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        zIndex:100
      }}
    >
      <DateRange
        ranges={[
          {
            startDate: new Date(),

            endDate: new Date(),
          },
        ]}
        // onChange={(e) => onChange([e.selection])}
        maxDate={new Date(new Date().getFullYear(), 11, 31)}
      />
    </Box>
  );
}

export default DateRangeFilter;
