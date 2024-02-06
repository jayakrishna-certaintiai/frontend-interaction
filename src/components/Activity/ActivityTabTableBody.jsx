import React, { useState } from "react";
import {
  Checkbox,
  IconButton,
  TableBody,
  TableCell,
  TableRow,
  Tooltip,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import StarIcon from "@mui/icons-material/Star";
import StarOutlineIcon from "@mui/icons-material/StarOutline";
import FormatDatetime from "../../utils/helper/FormatDatetime.jsx";
import { Link } from "react-router-dom";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 0,
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

const headerCheckboxStyle = {
  color: "#00A398",
  "&.Mui-checked": { color: "#00A398" },
};

function ActivityTabTableBody({ data, tab }) {
  const [starredRows, setStarredRows] = useState([]);

  const handleStarClick = (rowIndex) => {
    const updatedStarredRows = [...starredRows];
    updatedStarredRows[rowIndex] = !updatedStarredRows[rowIndex];
    setStarredRows(updatedStarredRows);
  };

  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>
              {/* <Checkbox sx={headerCheckboxStyle} /> */}
              <IconButton onClick={() => handleStarClick(rowIndex)}>
                {starredRows[rowIndex] ? (
                  <StarIcon sx={{ color: "#FD5707" }} />
                ) : (
                  <StarOutlineIcon sx={{ color: "#FD5707" }} />
                )}
              </IconButton>
            </TableCell>
            <TableCell sx={{ ...cellStyle, textAlign: "left" }}>
              {FormatDatetime(row?.interactionTime) || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, textTransform: "capitalize" }}>
              {row?.interactionActivityType || ""}
            </TableCell>
            {(tab === "Activity" || tab === "Interactions") && (
              <>
                <TableCell sx={cellLinkStyle}>
                  {row?.interactionTo || ""}
                </TableCell>
                <TableCell sx={cellLinkStyle}>
                  {row?.interactionFrom || ""}
                </TableCell>
              </>
            )}
            {tab === "Tasks" && (
              <>
                <TableCell sx={cellStyle}>{row?.status || ""}</TableCell>
                <TableCell sx={cellLinkStyle}>{row?.assignee || ""}</TableCell>
                <TableCell sx={cellLinkStyle}>{row?.assigner || ""}</TableCell>
              </>
            )}
            <TableCell sx={cellLinkStyle}>
              <Link to="/activity/info">{row?.relatedTo || ""}</Link>
            </TableCell>
            {tab === "Interactions" && (
              <TableCell sx={cellLinkStyle}>{row?.project || ""}</TableCell>
            )}
            <TableCell sx={cellStyle}>
              {row?.interactionSubject || ""}
            </TableCell>
            {/* <TableCell sx={{ ...cellStyle, textTransform: "capitalize" }}>
              {row?.interactionDesc || ""}
            </TableCell> */}
            {tab === "Interactions" && (
              <TableCell sx={cellLinkStyle}>
                <Link to="/activity/info">
                  {row?.interactionID ? (
                    <Tooltip title={row?.interactionID}>
                      <span>
                        {row?.interactionID.substring(0, 15)}
                        {row?.interactionID.length > 15 && "..."}
                      </span>
                    </Tooltip>
                  ) : (
                    ""
                  )}
                </Link>
              </TableCell>
            )}
            <TableCell align="center" sx={cellStyle}>
              <OpenInNewIcon
                sx={{
                  fontSize: "20px",
                  color: "#9F9F9F",
                  mt: 0.5,
                  "&:hover": { color: "#FD5707" },
                }}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ActivityTabTableBody;
