import { Box, InputBase, InputLabel } from "@mui/material";
import React from "react";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import LineChart from "../Common/LineChart";
import UpdationDetails from "../Common/UpdationDetails";

const styles = {
  label: {
    color: "#404040",
    fontSize: "13px",
    fontWeight: 500,
  },
  inputBase: {
    borderRadius: "20px",
    height: "40px",
    border: "1px solid #E4E4E4",
    pl: 1,
    mb: 1,
  },
};

function Financial({
  data,
  totalExpense,
  totalBudget,
  rndExpense,
  date,
  latestUpdateTime,
  modifiedBy,
}) {
  // console.log("data:", data)
  return (
    <>
      <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1 }}>
        <UpdationDetails
          isAuth={useHasAccessToFeature("F014", "P000000001")}
          latestUpdateTime={latestUpdateTime}
          modifiedBy={modifiedBy}
        />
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
              value={`$ ${
                Number(data?.[0]?.TotalBudget)?.toLocaleString() || ""
              }`}
              disabled
              // startAdornment={
              //   <InputAdornment position="start">$</InputAdornment>
              // }
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>Total Expenses Cumulated</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={`$ ${
                Number(data?.[0]?.TotalExpense)?.toLocaleString() || ""
              }`}
              disabled
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>R&D Expenses Cumulated</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={`$ ${
                Number(data?.[0]?.RnDExpenseCumulative)?.toLocaleString() || ""
              }`}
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
      </Box>
    </>
  );
}

export default Financial;
