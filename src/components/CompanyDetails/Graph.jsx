import { Box, InputBase, InputLabel } from "@mui/material";
import React, { useState, useEffect } from "react";
import LineChart from "../Common/LineChart";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";
import { Authorization_header } from "../../utils/helper/Constant";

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
    totalExpense,
    rndExpenseCumulative,
    date,
    symbol,
}) {
    const [formattedDays, setFormattedDays] = useState([]);
    const totalExpenseSum = totalExpense?.reduce((acc, expense) => acc + expense, 0) || "0";
    const rndExpenseSum = rndExpenseCumulative?.reduce((acc, expense) => acc + expense, 0) || "0";
    // const fetchCurrency = async () => {
    //     try {
    //         const res = await axios.get(`${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/${companyDetails?.companyId}/get-currency`, Authorization_header());
    //         const currency = res?.data?.data?.currency;
    //         setCurrency(currency);
    //         const symbol = res?.data?.data?.symbol;
    //         setCurrencySymbol(symbol);
    //     }
    //     catch (error) {
    //         console.error("Error fetching in currency", error);
    //     }
    // }

    // useEffect(() => {
    //     fetchCurrency();
    // }, [companyDetails?.companyId]);

    const changeDatesFormat = (dates) => {
        const hash = {
            "1": "Jan",
            "2": "Feb",
            "3": "Mar",
            "4": "Apr",
            "5": "May",
            "6": "Jun",
            "7": "Jul",
            "8": "Aug",
            "9": "Sep",
            "10": "Oct",
            "11": "Nov",
            "12": "Dec"
        }
        const changedDates = dates?.map(d => {
            return (`${hash[d.month]}-${d.year}`);
        })
        setFormattedDays(changedDates);
    }

    useEffect(() => {
        changeDatesFormat(date);
    }, [date])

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
                        symbol={symbol}
                        totalExpense={totalExpense}
                        rndExpenseCumulative={rndExpenseCumulative}
                        date={formattedDays}
                    />
                </Box>
            </Box>
        </>
    );
}

export default Graph;
