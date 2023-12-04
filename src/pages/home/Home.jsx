import React from "react";
import Header from "../../components/Header";
import Navbar from "../../components/Navbar";
import { Paper, Typography, Box } from "@mui/material";
import Notification from "../../components/Notification";
import BarChart from "../../components/BarChart";
import DonutChart from "../../components/Homepage/DonutChart";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

function Home() {
  const activities = [
    {
      relatedTo: "TS_Oct23",
      subject: "Uncertain Hours",
      to: "Prabhu Balakrishnan",
      from: "Adam Smith",
      content: "Lorem ipsum dolor sit amet...",
      date: "29/10/2023 12:45:34",
    },
    {
      relatedTo: "TS_Oct23",
      subject: "Uncertain Hours",
      to: "Prabhu Balakrishnan",
      from: "Adam Smith",
      content: "Lorem ipsum dolor sit amet...",
      date: "29/10/2023 12:45:34",
    },
    {
      relatedTo: "TS_Oct23",
      subject: "Uncertain Hours",
      to: "Prabhu Balakrishnan",
      from: "Adam Smith",
      content: "Lorem ipsum dolor sit amet...",
      date: "29/10/2023 12:45:34",
    },
    // ... add more activities here
  ];
  return (
    <div>
      <Header />
      <Navbar />
      <Paper
        sx={{ width: "95%", mx: "auto", mt: 3, p: 2, borderRadius: "20px" }}
      >
        <Box display="flex" flexDirection="column" alignItems="flex-start">
          <Typography variant="h4" color="#FD5707">
            Good Morning Prabhu!
          </Typography>
          <Typography variant="h6" color="#404040" gutterBottom>
            Kickstart your day with these essentials awaiting your attention:
          </Typography>
        </Box>
        <Notification />
      </Paper>
      <Box
        sx={{ width: "95%", mx: "auto", display: "flex", mt: 3, gap: "20px" }}
      >
        <Paper sx={{ flex: 1, borderRadius: "20px", height: "250px" }}>
          <BarChart title={"R&D Expense By Company (in $)"} />
        </Paper>
        <Paper sx={{ flex: 1, borderRadius: "20px", height: "250px" }}>
          <BarChart title={"R&D Expense By Tax Consultant (in $)"} />
        </Paper>
        <Paper sx={{ flex: 1, borderRadius: "20px", height: "250px" }}>
          <DonutChart title={"R&D Claims This Year"} />
        </Paper>
      </Box>
      <Box sx={{ width: "95%", mx: "auto", display: "flex", mt: 3, gap: "20px" }}>
        <Paper elevation={3} sx={{ height: "250px", overflow: "hidden", flex:1, borderRadius: "20px", }}>
          <Box sx={{display:"flex", alignItems:"center", justifyContent:"space-between",borderBottom: "1px solid #e0e0e0",}}>
          <Typography
            variant="h6"
            component="div"
            sx={{
              padding: 1,
              fontSize: "17px",
              fontWeight: 600,
            }}
          >
            Recent Activity
          </Typography>
          <OpenInNewIcon sx={{mr:1, fontSize: "20px", color:"#9F9F9F"}}/>
          </Box>
          <Box sx={{ overflowY: "auto", height: "calc(100% - 48px)" }}>
            <List sx={{ width: "100%" }}>
              {activities.map((activity, index) => (
                <React.Fragment key={index}>
                  <ListItem>
                    <ListItemText
                      primary={activity.subject}
                      secondary={`To: ${activity.to} From: ${activity.from}`}
                    />
                    <Typography variant="body2" color="text.secondary">
                      {activity.date}
                    </Typography>
                  </ListItem>
                  {index < activities.length - 1 && <Divider component="li" />}
                </React.Fragment>
              ))}
            </List>
          </Box>
        </Paper>
        <Paper elevation={3} sx={{ height: "250px", overflow: "hidden", flex:1,borderRadius: "20px", }}>
          <Typography
            variant="h6"
            component="div"
            sx={{
              padding: 2,
              borderBottom: "1px solid #e0e0e0",
              fontSize: "17px",
              fontWeight: 600,
            }}
          >
            Recent Activity
          </Typography>
          <Box sx={{ overflowY: "auto", height: "calc(100% - 48px)" }}>
            <List sx={{ width: "100%" }}>
              {activities.map((activity, index) => (
                <React.Fragment key={index}>
                  <ListItem>
                    <ListItemText
                      primary={activity.subject}
                      secondary={`To: ${activity.to} From: ${activity.from}`}
                    />
                    <Typography variant="body2" color="text.secondary">
                      {activity.date}
                    </Typography>
                  </ListItem>
                  {index < activities.length - 1 && <Divider component="li" />}
                </React.Fragment>
              ))}
            </List>
          </Box>
        </Paper>
      </Box>
    </div>
  );
}

export default Home;
