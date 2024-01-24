import MailIcon from "@mui/icons-material/Mail";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { Box, Divider, Grid, List, ListItem, Typography } from "@mui/material";
import React from "react";
import Heading from "./Heading";

const containerStyle = { height: "100%" };
const boxStyle = { overflowY: "auto", height: "calc(100% - 48px)" };
const listStyle = { width: "100%" };
const listItemBoxStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  px: 2,
  mt: 1
};
const mailIconStyle = { mr: 1, fontSize: "18px", color: "black" };
const dateTextStyle = { display: "flex", alignItems: "center" };
const textStyle = {
  textDecoration: "none",
  color: "black",
  fontWeight: 600,
  fontSize: "15px",
};
const spanTextStyle = {
  color: "#00A398",
  fontSize: "15px",
  textDecoration: "underline",
};
const contentTextStyle = { fontSize: "15px", color: "#9F9F9F", mt: 1 };

function ActivitySection() {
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
    <div style={containerStyle}>
      <Heading title={"Recent Activity"} />
      <Box sx={boxStyle}>
        <List sx={listStyle}>
          {activities.map((activity, index) => (
            <React.Fragment key={index}>
              <Box sx={listItemBoxStyle}>
                <Typography sx={dateTextStyle}>
                  <MailIcon sx={mailIconStyle} />
                  Mail
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={dateTextStyle}>
                  {activity.date}
                  <OpenInNewIcon sx={{ ml: 1, fontSize: "18px", color: "#9F9F9F" }} />
                </Typography>
              </Box>
              <ListItem>
                <Grid container justifyContent="space-between">
                  <Grid item xs={6}>
                    <Typography sx={{...textStyle, mb:0.5}}>
                      Related To :{' '}
                      <Typography component="span" sx={spanTextStyle}>
                        {activity.relatedTo}
                      </Typography>
                    </Typography>
                    <Typography sx={textStyle}>
                      To :{' '}
                      <Typography component="span" sx={spanTextStyle}>
                        {activity.to}
                      </Typography>
                    </Typography>
                  </Grid>
                  <Grid item xs={6} style={{ textAlign: "left" }}>
                    <Typography sx={{...textStyle, mb:0.5}}>
                      Subject :{' '}
                      <Typography component="span" sx={{ fontSize: "15px" }}>
                        {activity.subject}
                      </Typography>
                    </Typography>
                    <Typography sx={textStyle}>
                      From :{' '}
                      <Typography component="span" sx={spanTextStyle}>
                        {activity.from}
                      </Typography>
                    </Typography>
                  </Grid>
                  <Typography sx={contentTextStyle}>
                    {activity.content}
                  </Typography>
                </Grid>
              </ListItem>
              {index < activities.length - 1 && <Divider component="li" />}
            </React.Fragment>
          ))}
        </List>
      </Box>
    </div>
  );
}

export default ActivitySection;
