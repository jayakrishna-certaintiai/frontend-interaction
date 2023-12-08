import React from "react";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import Header from "../../components/Common/Header";
import { Paper, Box } from "@mui/material";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import CompanySearchboxBody from "../../components/Companies/CompanySearchboxBody";

const data = [
  {
    id: 1,
    company: "Apple Inc.",
    location: "California",
    contact: "(336) 222-7000",
  },
  {
    id: 1,
    company: "Burlington Textiles Corp of America",
    location: "Texas",
    contact: "(632) 782-2619",
  },
];

function CompanyInfo() {
  return (
    <>
      <Header />
      <Navbar />
      <FloatingNotifications />
      <Box
        sx={{ display: "flex", width: "95%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            flex: 1,
            borderRadius: "20px",
            flexDirection: "column",
            height: "70vh",
            mb: 3,
          }}
        >
          <SearchboxHeader />
          <CompanySearchboxBody data={data} />
        </Paper>
        <Paper
          elevation={3}
          sx={{ display: "flex", flex: 3, borderRadius: "20px" }}
        >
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
    </>
  );
}

export default CompanyInfo;
