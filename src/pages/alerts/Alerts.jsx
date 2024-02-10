import { Paper } from "@mui/material";
import React from "react";
import TableIntro from "../../components/Common/TableIntro";

function Alerts() {
  return (
    <>
      <Paper
        sx={{
          display: "flex",
          width: "98%",
          mx: "auto",
          mt: 2,
          flexDirection: "column",
          borderRadius: "20px",
          mb: 3,
          boxShadow: "0px 3px 6px #0000001F",
        }}
      >
        <TableIntro/>
      </Paper>
    </>
  );
}

export default Alerts;
