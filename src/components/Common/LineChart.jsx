import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Box } from "@mui/material";

const LineChart = ({ totalExpense, totalBudget, rndExpense, date }) => {
  const options = {
    chart: {
      type: "line",
      zoomType: "x",
      height: "350px",
      zooming: { mouseWheel: { enabled: false } },
    },
    title: {
      text: "Cumulated Expense (in '000s $)",
      align: "left",
      style: {
        fontSize: "13px",
      },
    },
    exporting: {
      enabled: false,
    },
    xAxis: {
      categories: date,
      labels: {
        style: {
          color: "#404040",
          fontSize: "10px",
          fontWeight: "500",
        },
      },
    },
    yAxis: {
      title: {
        text: "",
      },
      labels: {
        style: {
          color: "#404040",
          fontSize: "10px",
          fontWeight: "500",
        },
      },
    },
    plotOptions: {
      series: {
        marker: {
          enabled: false,
          symbol: "square",
        },
        showInLegend: true,
      },
    },
    tooltip: {
      valueSuffix: "",
      shared: true,
      style: {
        fontSize: "11px",
        fontWeight: "500",
      },
    },
    legend: {
      align: "right",
      verticalAlign: "top",
      layout: "horizontal",
      alignColumns: false,
      itemStyle: {
        fontSize: "11px",
        fontWeight: "500",
      },
    },

    series: [
      {
        name: "Total Budget",
        data: totalBudget,
        color: "#078BFD",
        lineWidth: 2,
        marker: {
          enabled: true,
        },
      },
      {
        name: "Total Expense",
        data: totalExpense,
        color: "#00A398",
        lineWidth: 2,
        marker: {
          enabled: true,
        },
      },
      {
        name: "R&D Expense",
        data: rndExpense,
        color: "#FD5707",
        lineWidth: 2,
        marker: {
          enabled: true,
        },
      },
    ],
    credits: {
      enabled: false,
    },
  };

  return (
    <Box
      sx={{ border: "1px solid #E4E4E4", borderRadius: "20px", p: 1, mt: 2 }}
    >
      <HighchartsReact highcharts={Highcharts} options={options} />
    </Box>
  );
};

export default LineChart;
