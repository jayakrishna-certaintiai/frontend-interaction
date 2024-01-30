import { Box, InputBase, InputLabel } from "@mui/material";
import React from "react";
import LineChart from "../Common/LineChart";

const styles = {
  label: {
    color: "#404040",
    fontSize: "13px",
    fontWeight: 500,
  },
  inputBase: {
    borderRadius: "20px",
    height: "40px",
    // border: "1px solid #E4E4E4",
    pl: 1,
    mb: 1,
  },
};

function Highlights({ data, totalExpense, totalBudget, rndExpense, date }) {
  return (
    <>
      <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mt: 1,
            gap: 2,
            px: 1,
          }}
        >
          <Box>
            <InputLabel sx={styles.label}>Total Budget</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={`$ ${data?.highlights?.[0]?.totalBudget || ""}`}
              disabled
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>Total Expenses Cumulated</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={`$ ${data?.highlights?.[0]?.totalExpense || ""}`}
              disabled
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>R&D Expenses Cumulated</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={`$ ${data?.highlights?.[0]?.rndExpenseCumulative || ""}`}
              disabled
            />
          </Box>
        </Box>
        <Box sx={{ px: 1 }}>
          <LineChart
            totalBudget={totalBudget}
            totalExpense={totalExpense}
            rndExpense={rndExpense}
            date={date}
          />
        </Box>
        <Box sx={{ px: 1 }}>
          <Box
            sx={{
              mt: 2,
              borderRadius: "20px",
              border: "1px solid #E4E4E4",
              p: 1,
              height: "200px",
            }}
          >
            Graph 2
          </Box>
          <Box
            sx={{
              mt: 2,
              borderRadius: "20px",
              border: "1px solid #E4E4E4",
              p: 1,
              height: "200px",
            }}
          >
            Graph 3
          </Box>
          <Box
            sx={{
              mt: 2,
              borderRadius: "20px",
              border: "1px solid #E4E4E4",
              p: 1,
              height: "200px",
            }}
          >
            Graph 4
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Highlights;
