import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Box } from '@mui/material';

const LineChart = () => {
    const options = {
        title: {
            text: "Expense (in 000s $)",
            align: 'left',
            style: {
                fontSize: '15px' // Reduces the font size of the title
            }
        },
        exporting: {
            enabled: false 
          },
        xAxis: {
            categories: ['05/23', '06/23', '07/23', '08/23', '09/23', '10/23', '11/23', '12/23']
        },
        yAxis: {
            title: {
                text: ''
            }
        },
        plotOptions: {
            series: {
                marker: {
                    enabled: false,
                    symbol: 'square'
                },
                // To change the legend color independently (optional)
                showInLegend: true
            }
        },
        legend: {
            align: 'right',
            verticalAlign: 'top',
            floating: true,
            borderWidth: 0,
            symbolWidth: 12, // This sets the width of the legend symbol
            symbolRadius: 0 
        },
        
        series: [{
            name: 'Total Budget',
            data: [18,18,18,18,18,18,18,18], 
            color:"#078BFD"
        }, {
            name: 'Total Expense',
            data: [2,3,4,5,6,7,8,9],
            color:"#00A398"
        }, {
            name: 'R&D Expense',
            data: [5,6,6,7,2,3,3,4],
            color:"#FD5707"
        }]
    };

    return (
        <Box sx={{border:"1px solid #E4E4E4", borderRadius:"20px", p:1, mt:2}}>
            <HighchartsReact highcharts={Highcharts} options={options} />
        </Box>
    );
}

export default LineChart;
