import React from "react";
import Heading from "./Heading";
import { Box, Typography,List,Divider } from "@mui/material";

function News() {
    const news=[
        {
            datetime: "December 10, 2022 10:35 AM",
            content:"A cornerstone of U.S. tax policy (and for many other countries) has been to encourage and support research and development (R&D) in this country. Policymakers on bothsides of the aisle have long recognized the importance of incentivizing companies to engage in R&D. Innovation and improved productivity are the hallmarks of a growing economy, job creation and higher wages. The tax code has supported R&D primarily through two policies: 1) allow forcompanies to elect to expense R&D costs (i.e. deduct in the first year); and, 2) …Read More",
            headline:"R&D Tax Credit — An Update On A Lifeline For Small And Medium Business",
            image: "assets/news.png",
            magazine: "Forbes"
        },
        {
            datetime: "December 10, 2022 10:35 AM",
            content:"A cornerstone of U.S. tax policy (and for many other countries) has been to encourage and support research and development (R&D) in this country. Policymakers on bothsides of the aisle have long recognized the importance of incentivizing companies to engage in R&D. Innovation and improved productivity are the hallmarks of a growing economy, job creation and higher wages. The tax code has supported R&D primarily through two policies: 1) allow forcompanies to elect to expense R&D costs (i.e. deduct in the first year); and, 2) …Read More",
            headline:"R&D Tax Credit — An Update On A Lifeline For Small And Medium Business",
            image: "assets/news.png",
            magazine: "Forbes"
        },
    ]

  return (
    <div style={{ height: "100%" }}>
      <Heading title={"Latest News"} />

      <Box sx={{ overflowY: "auto", height: "calc(100% - 48px)", mt: 1 }}>
        <List sx={{ width: "100%" }}>
          {news.map((item, index) => (
            <React.Fragment key={index}>
              <Box sx={{ display: "flex", px: 2, alignItems: "start", mt:1, mb:1 }}>
                {" "}
                <Box sx={{ overflow: "hidden", flexShrink: 0, mr: 2 }}>
                  {" "}
                  <img
                    src={item.image}
                    alt="news"
                    width="240px"
                    height="188px"
                    style={{ borderRadius: "20px" }}
                  />
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  {" "}
                  <Typography sx={{ fontSize: "25px", fontWeight: 600 }}>
                    {item.headline}
                  </Typography>
                  <Typography sx={{ mb: 1, fontSize: "17px" }}>
                    {item.datetime} &bull; {item.magazine}
                  </Typography>
                  <Typography sx={{ fontSize: "17px", color: "#9F9F9F" }}>
                    {item.content}
                  </Typography>
                </Box>
              </Box>
              {index < news.length - 1 && <Divider component="li" />}
            </React.Fragment>
          ))}
        </List>
      </Box>
    </div>
  );
}

export default News;
