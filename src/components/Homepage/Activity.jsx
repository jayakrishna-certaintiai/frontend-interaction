import React from "react";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import MailIcon from "@mui/icons-material/Mail";
import { Typography, Box, Grid, Divider, List, ListItem } from "@mui/material";
import Heading from "./Heading";

function Activity() {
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
    <div style={{ height: "100%" }}>
      <Heading title={"Recent Activity"} />
      <Box sx={{ overflowY: "auto", height: "calc(100% - 48px)" }}>
        <List sx={{ width: "100%" }}>
          {activities.map((activity, index) => (
            <React.Fragment key={index}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  px: 2,
                  mt:1
                }}
              >
                <Typography sx={{ display: "flex", alignItems: "center" }}>
                  <MailIcon sx={{ mr: 1, fontSize: "18px", color: "black" }} />
                  Mail
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ display: "flex", alignItems: "center" }}
                >
                  {activity.date}
                  <OpenInNewIcon
                    sx={{ ml: 1, fontSize: "18px", color: "#9F9F9F" }}
                  />
                </Typography>
              </Box>
              <ListItem>
                <Grid container justifyContent="space-between">
                  <Grid item xs={6}>
                    <Typography
                      sx={{
                        textDecoration: "none",
                        color: "black",
                        fontWeight: 600,
                        fontSize: "15px",
                      }}
                    >
                      Related To :
                      <Typography
                        component="span"
                        sx={{
                          color: "#00A398",
                          fontSize: "15px",
                          textDecoration: "underline",
                        }}
                      >
                        {" "}
                        TS_Oct23
                      </Typography>
                    </Typography>
                    <Typography
                      sx={{
                        color: "black",
                        fontWeight: 600,
                        fontSize: "15px",
                      }}
                    >
                      To :
                      <Typography
                        component="span"
                        sx={{
                          color: "#00A398",
                          fontSize: "15px",
                          textDecoration: "underline",
                        }}
                      >
                        {" "}
                        Prabhu Balakrishnan
                      </Typography>
                    </Typography>
                  </Grid>
                  <Grid item xs={6} style={{ textAlign: "left" }}>
                    <Typography
                      sx={{
                        color: "black",
                        fontWeight: 600,
                        fontSize: "15px",
                      }}
                    >
                      Subject :
                      <Typography component="span" sx={{ fontSize: "15px" }}>
                        {" "}
                        Uncertain Hours
                      </Typography>
                    </Typography>
                    <Typography
                      sx={{
                        color: "black",
                        fontWeight: 600,
                        fontSize: "15px",
                      }}
                    >
                      From :
                      <Typography
                        component="span"
                        sx={{
                          color: "#00A398",
                          fontSize: "15px",
                          textDecoration: "underline",
                        }}
                      >
                        {" "}
                        Adam Smith
                      </Typography>
                    </Typography>
                  </Grid>
                  <Typography
                    sx={{ fontSize: "15px", color: "#9F9F9F", mt: 1 }}
                  >
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Nisi hic repellendus necessitatibus quo tenetur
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

export default Activity;
