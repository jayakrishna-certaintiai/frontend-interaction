import React, {useState, useEffect} from 'react'
import Header from '../../components/Common/Header'
import Navbar from '../../components/Common/Navbar'
import FloatingNotifications from '../../components/Common/FloatingNotifications'
import { Box, Paper } from "@mui/material";
import BarChart from '../../components/Common/BarChart';
import ProjectsTableStack from '../../components/Projects/ProjectsTableStack';
import axios from 'axios';

const chartPaperStyle = {
    flex: 1,
    borderRadius: "20px",
    height: "300px",
  };
  
  const layoutBoxStyle = {
    width: "95%",
    mx: "auto",
    display: "flex",
    mt: 3,
    gap: "20px",
  };

function Projects() {

  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://34.132.79.126:8081/api/v1/projects/001/a0ds/get-projects"
        );
        console.log(response.data.data);
        setData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
       <Header/>
       <Navbar/>
       <FloatingNotifications/>
       <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"R&D Percentage out of Total Expense"} />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"Upcoming Project TTC"} />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"Uncertain R&D Hours"} />
        </Paper>
      </Box> 
      <Paper
        sx={{ width: "95%", mx: "auto", mt: 3, borderRadius: "25px", mb: 3 }}
      >
        <ProjectsTableStack data={data}/>
      </Paper>
    </>
  )
}

export default Projects