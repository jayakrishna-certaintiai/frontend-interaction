import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import UpdationDetails2 from "../Common/UpdationDetails2";
import { Box } from "@mui/material";

// Dummy data to populate the table
const rows = [
  {
    timestamp: "14/12/2023 12:35:57",
    nonRnDAdjustment: 6532,
    nonRnDCumulative: 6532,
    rndAdjustment: 1440,
    rndCumulative: 1440,
    source: "R&D Override",
  },
  {
    timestamp: "14/12/2023 12:35:57",
    nonRnDAdjustment: -7218,
    nonRnDCumulative: 0,
    rndAdjustment: -754,
    rndCumulative: 0,
    source: "R&D Override",
  },
  {
    timestamp: "09/11/2023 12:47:21",
    nonRnDAdjustment: +16,
    nonRnDCumulative: 7218,
    rndAdjustment: +42,
    rndCumulative: 754,
    source: "Certainti.ai",
  },
  {
    timestamp: "08/11/2023 12:47:21",
    nonRnDAdjustment: +352,
    nonRnDCumulative: 7202,
    rndAdjustment: +113,
    rndCumulative: 712,
    source: "Email",
  },
  {
    timestamp: "30/10/2023 12:47:21",
    nonRnDAdjustment: +1923,
    nonRnDCumulative: 6850,
    rndAdjustment: +354,
    rndCumulative: 599,
    source: "TS_Oct23",
  },
  {
    timestamp: "04/10/2023 12:47:21",
    nonRnDAdjustment: +421,
    nonRnDCumulative: 4927,
    rndAdjustment: +45,
    rndCumulative: 245,
    source: "Email",
  },
];
const headerCellStyle = {
  fontSize: "12px",
  borderRight: "1px solid rgba(64, 64, 64, 0.3)",
  whiteSpace: "nowrap",
  px: 0.5,
  py: 0,
  textAlign: "center",
  borderBottom: "1px solid rgba(64, 64, 64, 0.1)",
};

export default function RnDHistory() {
  return (
    <>
      <Box sx={{ ml: 1, mb: 1 }}>
        <UpdationDetails2 />
      </Box>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="R&D table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "rgba(64, 64, 64, 0.2)" }}>
              <TableCell sx={headerCellStyle}>Timestamp</TableCell>
              <TableCell align="left" colSpan={2} sx={headerCellStyle}>
                Non R&D Hours
              </TableCell>
              <TableCell align="left" colSpan={2} sx={headerCellStyle}>
                R&D Hours
              </TableCell>
              <TableCell align="left" sx={headerCellStyle}>
                Source
              </TableCell>
              <TableCell sx={headerCellStyle}></TableCell>
            </TableRow>
            <TableRow sx={{ backgroundColor: "rgba(64, 64, 64, 0.1)" }}>
              <TableCell sx={headerCellStyle}></TableCell>
              <TableCell align="center" sx={headerCellStyle}>
                Adjustment
              </TableCell>
              <TableCell align="center" sx={headerCellStyle}>
                Cumulative
              </TableCell>
              <TableCell align="center" sx={headerCellStyle}>
                Adjustment
              </TableCell>
              <TableCell align="center" sx={headerCellStyle}>
                Cumulative
              </TableCell>
              <TableCell sx={headerCellStyle}></TableCell>
              <TableCell sx={headerCellStyle}></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={index}>
                <TableCell component="th" scope="row" sx={headerCellStyle}>
                  {row.timestamp}
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    ...headerCellStyle,
                    color: row.nonRnDAdjustment > 0 ? "green" : "red",
                  }}
                >
                  {row.nonRnDAdjustment}
                </TableCell>
                <TableCell align="center" sx={headerCellStyle}>
                  {row.nonRnDCumulative}
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    ...headerCellStyle,
                    color: row.rndAdjustment > 0 ? "green" : "red",
                  }}
                >
                  {row.rndAdjustment}
                </TableCell>
                <TableCell align="center" sx={headerCellStyle}>
                  {row.rndCumulative}
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    ...headerCellStyle,
                    color: "#00A398",
                    textDecoration: "underline",
                  }}
                >
                  {row.source}
                </TableCell>
                <TableCell align="center" sx={headerCellStyle}>
                  <OpenInNewIcon
                    sx={{ fontSize: "20px", color: "#9F9F9F", mt: 0.5 }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
