import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Typography } from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import NorthIcon from '@mui/icons-material/North';

function BarChart({ title }) {
  const options = {
    chart: {
      type: 'bar',
      height: 200,
      width: 416,
    },
    exporting: {
      enabled: false 
    },
    title: {
      text: '' 
    },
    xAxis: {
      categories: ['Apple Inc.', 'Burlington', 'ABC', 'PQR', 'XYZ'],
      title: {
        text: null
      }
    },
    yAxis: {
      min: 0,
      title: {
        text: 'R&D Expense',
        align: 'high'
      },
      labels: {
        overflow: 'justify'
      }
    },
    plotOptions: {
      bar: {
        dataLabels: {
          enabled: false
        }
      }
    },
    legend: {
      enabled: false
    },
    credits: {
      enabled: false
    },
    series: [{
      name: 'R&D Expense',
      data: [10, 23, 15, 8, 25],
      color: '#00A398'
    }]
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography
          sx={{
            color: '#404040',
            fontSize: '13px',
            ml: 1,
            mt: 1,
            alignItems: 'center',
            display: 'inline-flex',
            fontWeight: 600
          }}
        >
          {title}
          <NorthIcon
            sx={{
              color: '#9F9F9F',
              fontSize: '15px',
              '&:hover': {
                color: '#FD5707',
              },
            }}
          />
        </Typography>
        <Typography
          sx={{
            color: '#9F9F9F',
            fontSize: '13px',
            ml: 1,
            mt: 1,
            mr: 0.2,
            display: 'inline-flex',
            alignItems: 'center',
            textDecoration: 'underline',
            cursor: 'pointer',
            '&:hover': {
              color: '#FD5707',
              '& svg': {
                backgroundColor: '#FD5707',
              },
            },
          }}
        >
          View More Details
          <ChevronRightIcon
            sx={{
              backgroundColor: '#9F9F9F',
              borderRadius: '50%',
              color: 'white',
              height: '13px',
              width: '13px',
              ml: '4px',
            }}
          />
        </Typography>
      </div>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
}

export default BarChart;
