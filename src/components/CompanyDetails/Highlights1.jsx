import { Box, InputBase, InputLabel } from "@mui/material";
import React from "react";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import LineChart from "../Common/LineChart";
import UpdationDetails from "../Common/UpdationDetails";
// import CustomLineChart from "./CustomLineChart";
// import CustomLineChart from "./CustomLineChart";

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

function Highlights1({
    data,
    totalExpense,
    totalBudget,
    rndExpense,
    date,
    latestUpdateTime,
    modifiedBy,
    symbol,
    info
}) {
    const totalExpenseSum = totalExpense?.reduce((acc, expense) => acc + expense, 0) || "0";
    const totalBudgetSum = totalBudget?.reduce((acc, expense) => acc + expense, 0) || "0";
    const rndExpenseSum = rndExpense?.reduce((acc, expense) => acc + expense, 0) || "0";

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
                            value={`${symbol} ${totalBudgetSum?.toLocaleString('en-US') || ""}`}
                            disabled
                        />
                    </Box>
                    <Box>
                        <InputLabel sx={styles.label}>Total Expenses Cumulated</InputLabel>
                        <InputBase
                            type="text"
                            sx={styles.inputBase}
                            value={`${symbol} ${totalExpenseSum?.toLocaleString('en-US') || ""}`}
                            disabled
                        />
                    </Box>
                    <Box>
                        <InputLabel sx={styles.label}>R&D Expenses Cumulated</InputLabel>
                        <InputBase
                            type="text"
                            sx={styles.inputBase}
                            value={`${symbol} ${rndExpenseSum?.toLocaleString('en-US') || ""}`}
                            disabled
                        />
                    </Box>
                </Box>
                <Box sx={{ px: 1 }}>
                    <LineChart
                        symbol={symbol}
                        totalBudget={totalBudget}
                        totalExpense={totalExpense}
                        rndExpense={rndExpense}
                        date={date}
                    />
                    {/* <CustomLineChart totalBudget={totalBudget} totalExpense={totalExpense} rndExpense={rndExpense} date={data} /> */}
                    {/* <CustomLineChart totalBudget={totalBudget} totalExpense={totalExpense} rndExpense={rndExpense} date={data} /> */}
                </Box>
            </Box>
        </>
    );
}

export default Highlights1;
