import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import BarChartTitle from "./BarChartTitle";

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
};

function BarChart({ title }) {
  const options = {
    chart: {
      type: "bar",
      height: 250,
      width: 416,
      plotBackgroundColor: null,
      plotBorderWidth: 1,
      plotBorderColor: "#E4E4E4",
    },
    exporting: {
      enabled: false,
    },
    title: {
      text: "",
    },
    xAxis: {
      categories: ["Apple Inc.", "Burlington", "ABC", "PQR", "XYZ"],
      title: {
        text: null,
      },
    },
    yAxis: {
      min: 0,
      title: {
        text: "R&D Expense",
        align: "high",
      },
      labels: {
        overflow: "justify",
      },
      opposite: true,
    },
    plotOptions: {
      bar: {
        dataLabels: {
          enabled: false,
        },
      },
    },
    legend: {
      enabled: false,
    },
    credits: {
      enabled: false,
    },
    series: [
      {
        name: "R&D Expense",
        data: [10, 23, 15, 8, 25],
        color: "#00A398",
      },
    ],
  };

  return (
    <div>
      <div style={headerStyle}>
        <BarChartTitle title={title} />
      </div>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
}

export default BarChart;
