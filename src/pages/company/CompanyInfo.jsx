import React from "react";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import Header from "../../components/Common/Header";
import {
  Paper,
  Box,
  Typography,
  InputBase,
  InputAdornment,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { GiPin } from "react-icons/gi";
import SearchIcon from "@mui/icons-material/Search";
import { HiFilter } from "react-icons/hi";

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
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 1,
              p:1
            }}
          >
            <Box sx={{ flexDirection: "column" }}>
              <Typography
                sx={{
                  display: "flex",
                  alignItems: "center",
                  fontSize: "17px",
                  fontWeight: 600,
                }}
              >
                All Companies
                <KeyboardArrowDownIcon
                  sx={{ fontSize: "17px", ml: 0.2, mr: 1 }}
                />
              </Typography>
              <Typography sx={{ color: "#9F9F9F", fontSize: "13px" }}>
                67 items &bull; Updated 3 minutes ago
              </Typography>
            </Box>
            <Box>
              <GiPin
                style={{
                  borderRadius: "50%",
                  border: "1px solid #00A398",
                  padding: "5px",
                  fontSize: "30px",
                  color: "#00A398",
                  marginLeft: "8px",
                }}
              />
              <KeyboardArrowDownIcon
                sx={{
                  borderRadius: "50%",
                  border: "1px solid #00A398",
                  padding: "2px",
                  fontSize: "30px",
                  backgroundColor: "#00A398",
                  color: "white",
                  ml: 1,
                }}
              />
            </Box>
          </Box>
          <Box
            sx={{ mt: 1, alignItems: "center", display: "flex", mb: 1, p: 1 }}
          >
            <InputBase
              type="text"
              placeholder="Search..."
              startAdornment={
                <InputAdornment position="start">
                  <SearchIcon
                    sx={{
                      color: "#9F9F9F",
                      ml: "3px",
                      mr: "-3px",
                      width: "20px",
                      height: "20px",
                    }}
                  />
                </InputAdornment>
              }
              sx={{
                borderRadius: "20px",
                width: "80%",
                height: "35px",
                border: "1px solid #9F9F9F",
                mr: 2,
              }}
            />
            <HiFilter
              style={{
                color: "white",
                borderRadius: "50%",
                backgroundColor: "#00A398",
                fontSize: "35px",
                padding: "5px",
                marginRight: "16px",
              }}
            />
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              p: 1,
              mb: 2,
              backgroundColor: "rgba(0, 163, 152, 0.1)",
            }}
          >
            <Typography sx={{ fontWeight: 600 }}>Apple Inc.</Typography>
            <Box sx={{ justifyContent: "space-between", display: "flex" }}>
              <span>California</span>
              <span>(336) 222-7000</span>
            </Box>

            <Typography sx={{ fontWeight: 600 }}>
              Burlington Textiles Corp of America
            </Typography>
            <Box sx={{ justifyContent: "space-between", display: "flex" }}>
              <span>Texas</span>
              <span>(632) 782-2619</span>
            </Box>
          </Box>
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
