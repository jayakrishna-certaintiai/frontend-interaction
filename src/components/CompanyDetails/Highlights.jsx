import { Box, InputBase, InputLabel, useScrollTrigger } from "@mui/material";
import React, { useEffect, useState } from "react";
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

function Highlights({ data, totalExpense, rndExpense, date, currencySymbol }) {
  const [symbol, setSymbol] = useState("");
  const [totalExpensevalue, setTotalExpenseValue] = useState();
  const [totalRndExpenseValue, setTotalRndExpenseValue] = useState();

  useEffect(() => {
    setTotalExpenseValue(data?.highlights?.[0]?.totalExpense?.toLocaleString());
    setTotalRndExpenseValue(data?.highlights?.[0]?.rndExpenseCumulative?.toLocaleString());
  }, [data]);

  useEffect(() => {
    const codePoint = parseInt(currencySymbol, 16);
    const cursymbol = String.fromCharCode(codePoint);
    setSymbol(cursymbol);
  }, [currencySymbol])
  return (
    <>
    {console.log(symbol)}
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
            <InputLabel sx={styles.label}>Total Expenses</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={ totalExpensevalue ? `${symbol} ${totalExpensevalue}` : ""}
              disabled
            />
           

          </Box>
          <Box>
            <InputLabel sx={styles.label}>R&D Expenses</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={ totalRndExpenseValue ? `${symbol}${totalRndExpenseValue}` :""}
              disabled
            />
          </Box>
        </Box>
        <Box sx={{ px: 1 }}>
          <LineChart
            symbol={symbol}
            totalExpense={totalExpense}
            rndExpense={rndExpense}
            date={date}
          />
        </Box>
      </Box>
    </>
  );
}

export default Highlights;
