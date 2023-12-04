import React from "react";
import Chart from "react-apexcharts";
import { Typography } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import NorthIcon from "@mui/icons-material/North";

function BarChart({ title }) {
  const options = {
    chart: {
      type: "bar",
      height: 250,
      toolbar: {
        show: false, 
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: "50%",
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: ["Apple Inc.", "Burlington", "ABC", "PQR", "XYZ"],
      position: "top",
    },
    colors: ["#00A398"],
    yaxis: {
      labels: {
        show: true,
      },
    },
    grid: {
        show: true,
        borderColor: "#e0e0e0",
        position: "back", //default is "back" only
        xaxis: {
          lines: {
            show: true, 
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
      },
  };

  const series = [
    {
      name: "R&D Expense",
      data: [10, 23, 15, 8, 25],
    },
  ];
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
          <NorthIcon
            sx={{
              color: "#9F9F9F",
              fontSize: "15px",
              "&:hover": {
                  color: "#FD5707",
              },
            }}
          />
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
      <Chart options={options} series={series} type="bar" height={250} />
    </div>
  );
}

export default BarChart;
