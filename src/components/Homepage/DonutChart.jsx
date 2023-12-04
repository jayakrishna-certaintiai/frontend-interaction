import React from "react";
import Chart from "react-apexcharts";
import { Typography } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

function DonutChart({ title }) {
  const options = {
    labels: ["In Progress", "Completed"],
    colors: ["#FD5707", "#00A398"], // Use colors corresponding to your UI design
    legend: {
      show: true,
      position: "right",
      horizontalAlign: "center",
      fontSize: "14px",
      markers: {
        width: 10,
        height: 10,
      },
      formatter: function (seriesName, opts) {
        return `${seriesName}: ${opts.w.globals.series[opts.seriesIndex]}`;
      },
    },
    dataLabels: {
      enabled: false,
    },
    plotOptions: {
      pie: {
        donut: {
          size: "65%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total R&D Claims",
              formatter: function (w) {
                // Calculate the total number of claims
                return w.globals.seriesTotals.reduce((a, b) => {
                  return a + b;
                }, 0);
              },
            },
          },
        },
      },
    },
    tooltip: {
      y: {
        formatter: function (value) {
          return value; // Optionally format tooltip values here
        },
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  };

  const series = [11, 5]; // Your series data (in progress, completed)

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Typography
          sx={{
            color: "#404040",
            fontSize: "13px",
            ml: 1,
            mt: 1,
            alignItems: "center",
            display: "inline-flex",
            fontWeight: 600
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            color: "#9F9F9F",
            fontSize: "13px",
            ml: 1,
            mt: 1,
            mr: 0.2,
            display: "inline-flex",
            alignItems: "center",
            textDecoration: "underline",
            cursor: "pointer",
            "&:hover": {
              color: "#FD5707",
              "& svg": {
                backgroundColor: "#FD5707",
              },
            },
          }}
        >
          View More Details
          <ChevronRightIcon
            sx={{
              backgroundColor: "#9F9F9F",
              borderRadius: "50%",
              color: "white",
              height: "13px",
              width: "13px",
              ml: "4px",
            }}
          />
        </Typography>
      </div>
      <Chart options={options} series={series} type="donut" width="400" />
    </div>
  );
}

export default DonutChart;
