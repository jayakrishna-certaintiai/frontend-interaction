import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Box } from "@mui/material";

const LineChart = ({totalExpense, totalBudget, rndExpense, date}) => {
  const options = {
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
    },
    yAxis: {
      title: {
        text: "",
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
    legend: {
      align: "right",
      verticalAlign: "top",
      floating: true,
      borderWidth: 0,
      symbolWidth: 0,
      // symbolHeight:0,
      symbolRadius: 0,
      x: 15,
      itemStyle: {
        fontSize: "11px", // Sets the font size of the legend text
      },
      useHTML: true,
      labelFormatter: function () {
        return (
          '<span style="width: 10px; height: 10px; display: inline-block; margin-right: 3px; border-radius : 2px ; border: 1px solid ' +
          this.color +
          "; background-color: " +
          this.color +
          ';"></span>' +
          this.name
        );
      },
    },

    series: [
      {
        name: "Total Budget",
        data: totalBudget,
        color: "#078BFD",
      },
      {
        name: "Total Expense",
        data: totalExpense,
        color: "#00A398",
      },
      {
        name: "R&D Expense",
        data: rndExpense,
        color: "#FD5707",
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
