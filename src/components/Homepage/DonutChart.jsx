import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Typography } from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
// import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

require('highcharts/modules/exporting')(Highcharts);
require('highcharts/modules/export-data')(Highcharts);

function DonutChart({ title }) {
  const options = {
    chart: {
      type: 'pie',
      options3d: {
        enabled: true,
        alpha: 45,
      },
      height: 200, 
    // width: 400,
    },
    exporting: {
      enabled: false 
    },
    title: {
      text: null, // Custom title handled by Material-UI Typography
    },
    plotOptions: {
      pie: {
        innerSize: '65%',
        depth: 45,
        dataLabels: {
          enabled: false,
        },
        showInLegend: true
      },
    },
    series: [{
      name: 'R&D Claims',
      data: [
        { name: 'In Progress', y: 11, color: '#FD5707' },
        { name: 'Completed', y: 5, color: '#00A398' },
      ],
    }],
    legend: {
      align: 'right',
      verticalAlign: 'middle',
      layout: 'vertical',
      itemMarginTop: 5,
      itemMarginBottom: 5,
      labelFormatter: function () {
        return `${this.name}: ${this.y}`;
      }
    },
    tooltip: {
      pointFormat: '{series.name}: <b>{point.y}</b>'
    },
    responsive: {
      rules: [{
        condition: {
          maxWidth: 300
        },
        chartOptions: {
          legend: {
            align: 'center',
            verticalAlign: 'bottom',
            layout: 'horizontal'
          }
        }
      }]
    }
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

export default DonutChart;
