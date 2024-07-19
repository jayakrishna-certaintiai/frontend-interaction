import { Box, InputBase, InputLabel } from "@mui/material";
import React, { useState, useEffect } from "react";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import LineChart from "../Common/LineChart";
import UpdationDetails from "../Common/UpdationDetails";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";
import { Authorization_header } from "../../utils/helper/Constant";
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
        textAlign: "right",
        alignItems: "right",
    },
};

function Graph({
    data,
    totalExpense,
    rndExpenseCumulative,
    date,
    latestUpdateTime,
    modifiedBy,
}) {
    const totalExpenseSum = totalExpense?.reduce((acc, expense) => acc + expense, 0) || "0";
    const rndExpenseSum = rndExpenseCumulative?.reduce((acc, expense) => acc + expense, 0) || "0";
    const [currency, setCurrency] = useState('');
    const [currencySymbol, setCurrencySymbol] = useState('');
    const [companyDetails, setCompanyDetails] = useState(null);

    const fetchCurrency = async () => {
        try {
            const res = await axios.get(`${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/${companyDetails?.companyId}/get-currency`, Authorization_header());
            const currency = res?.data?.data?.currency;
            setCurrency(currency);
            const symbol = res?.data?.data?.symbol;
            setCurrencySymbol(symbol);
        }
        catch (error) {
            console.error("Error fetching in currency", error);
        }
    }

    useEffect(() => {
        fetchCurrency();
    }, [companyDetails?.companyId]);

    return (
        <>
            <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1 }}>
                {/* <UpdationDetails
                    isAuth={useHasAccessToFeature("F014", "P000000001")}
                    latestUpdateTime={latestUpdateTime}
                    modifiedBy={modifiedBy}
                /> */}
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
                            value={`$ ${totalExpenseSum?.toLocaleString('en-US') || ""}`}
                            disabled
                        />
                    </Box>
                    <Box>
                        <InputLabel sx={styles.label}>R&D Expenses</InputLabel>
                        <InputBase
                            type="text"
                            sx={styles.inputBase}
                            value={`$ ${rndExpenseSum?.toLocaleString('en-US') || ""}`}
                            disabled
                        />
                    </Box>
                </Box>
                <Box sx={{ px: 1 }}>
                    <LineChart
                        currencySymbol={currencySymbol}
                        totalExpense={totalExpense}
                        rndExpenseCumulative={rndExpenseCumulative}
                        date={date}
                    />
                </Box>
            </Box>
        </>
    );
}

export default Graph;
