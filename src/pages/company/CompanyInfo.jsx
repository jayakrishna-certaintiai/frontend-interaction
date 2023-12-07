import React from "react";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import Header from "../../components/Common/Header";
import { Paper,Box } from "@mui/material";

function CompanyInfo() {
  const headerHeight = 10; // Example height, adjust as needed
  const navbarHeight = 5; // Example height, adjust as needed
  const floatingNotificationsHeight = 5; // Example height, adjust as needed

  const topComponentsHeight =
    headerHeight + navbarHeight + floatingNotificationsHeight;
  return (
    <div style={{ height: "100vh", overflow: "hidden" }}>
      <Header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: headerHeight,
          zIndex: 100,
        }}
      />
      <Navbar
        style={{
          position: "fixed",
          top: headerHeight,
          left: 0,
          right: 0,
          height: navbarHeight,
          zIndex: 100,
        }}
      />
      <FloatingNotifications
        style={{
          position: "fixed",
          top: headerHeight + navbarHeight,
          left: 0,
          right: 0,
          height: floatingNotificationsHeight,
          zIndex: 100,
        }}
      />

      <div
        style={{
          paddingTop: topComponentsHeight,
          overflowY: "auto",
          height: `calc(100vh - ${topComponentsHeight}px)`,
        }}
      >
        <Box sx={{display:"flex", width:"95%", mx:"auto", gap:"20px"}}>
        <Paper elevation={3} sx={{ display: "flex", flex: 1, borderRadius:"20px" }}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus
          itaque, necessitatibus magnam pariatur aut a saepe earum consequuntur
          debitis molestias qui sed quae. Quod atque repellendus ab obcaecati
          dolorem mollitia perspiciatis soluta ipsa laboriosam dolores excepturi
          pariatur, sit porro iusto doloremque voluptatibus nulla, amet commodi?
          Quia laborum, pariatur maxime voluptate perspiciatis modi veritatis
          nemo quasi sapiente eum blanditiis consectetur? Reiciendis, nobis?
          Nostrum, atque sapiente aliquam delectus quibusdam consectetur eum
          laudantium obcaecati optio perferendis eos, mollitia similique ratione
          ducimus. Error at enim ipsum, quisquam sint rem eveniet commodi
          dolorem voluptas numquam doloremque necessitatibus non laudantium.
          Aperiam expedita dolorem eius perspiciatis fuga.
        </Paper>
        <Paper elevation={3} sx={{ display: "flex", flex: 5, borderRadius:"20px" }}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus
          itaque, necessitatibus magnam pariatur aut a saepe earum consequuntur
          debitis molestias qui sed quae. Quod atque repellendus ab obcaecati
          dolorem mollitia perspiciatis soluta ipsa laboriosam dolores excepturi
          pariatur, sit porro iusto doloremque voluptatibus nulla, amet commodi?
          Quia laborum, pariatur maxime voluptate perspiciatis modi veritatis
          nemo quasi sapiente eum blanditiis consectetur? Reiciendis, nobis?
          Nostrum, atque sapiente aliquam delectus quibusdam consectetur eum
          laudantium obcaecati optio perferendis eos, mollitia similique ratione
          ducimus. Error at enim ipsum, quisquam sint rem eveniet commodi
          dolorem voluptas numquam doloremque necessitatibus non laudantium.
          Aperiam expedita dolorem eius perspiciatis fuga.
        </Paper>
        </Box>
      </div>
    </div>
  );
}

export default CompanyInfo;
