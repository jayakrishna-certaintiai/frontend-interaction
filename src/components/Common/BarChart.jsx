import React, { useState, useEffect } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import BarChartTitle from "./BarChartTitle";
import { createObjectFromArray } from "../../utils/helper/DiffBwDays";

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
};

function BarChart({
  title,
  categories,
  data,
  dataType,
  labels,
  redirect = true,
}) {
  const [labelObj, setLabelObj] = useState(null);
  const [ascending, setAscending] = useState(true);
  // console.log("labels:", labels);
  useEffect(() => {
    // console.log("data:",data, "labels:",labels)
    setLabelObj(createObjectFromArray(data, labels));
    // console.log("log:",data, labels)
  }, [data, labels]);

  const categoryToDataMap = {};
  categories?.forEach((category, index) => {
    categoryToDataMap[category] = data[index];
  });

  const categoryDataPairs = Object.entries(categoryToDataMap).map(
    ([category, value]) => ({
      category,
      value,
    })
  );

  categoryDataPairs.sort((a, b) =>
    ascending ? a.value - b.value : b.value - a.value
  );

  const sortedCategories = categoryDataPairs.map((pair) => pair.category);
  const sortedData = categoryDataPairs.map((pair) => pair.value);

  const options = {
    chart: {
      type: "bar",
      height: 250,
      // width: 416,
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
      categories: sortedCategories,
      title: {
        text: null,
      },
      labels: {
        rotation: 0,
        formatter: function () {
          return this.value.length > 12
            ? this.value.slice(0, 12) + "…"
            : this.value;
        },
      },
    },
    yAxis: {
      min: 0,
      title: {
        text: null,
        align: "high",
      },
      labels: {
        rotation: 0,
        formatter: function () {
          if (dataType === "percentage") {
            return this.value + "%";
          } else if (dataType === "datetime") {
            // console.log(this.value);
            return labelObj?.[this.value];
          } else {
            return this.value;
          }
        },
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
        name: title,
        data: sortedData,
        color: "#00A398",
      },
    ],
    tooltip: {
      formatter: function () {
        if (dataType === "percentage") {
          return `${this.x}: ${this.y}%`;
        } else if (dataType === "datetime") {
          return `${this.x}: ${labelObj[this.y]}`;
        } else {
          return `${this.x}: ${this.y}`;
        }
      },
      shared: true,
      useHTML: true,
      style: {
        pointerEvents: "auto",
      },
    },
  };

  const chartContainerStyle = {
    width: "100%", // Set width as 100% to make it responsive
    maxWidth: "600px", // Optional: You can set a max-width if needed
  };

  return (
    <div style={chartContainerStyle}>
      <div style={headerStyle}>
        <BarChartTitle
          title={title}
          onSortClick={() => setAscending(!ascending)}
          ascending={ascending}
          redirect={redirect}
        />
      </div>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
}

export default BarChart;
