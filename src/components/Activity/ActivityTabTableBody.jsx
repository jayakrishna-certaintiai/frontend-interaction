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
import { Link, useNavigate } from "react-router-dom";
import { getDateWithTime } from "../../utils/helper/UpdateTimeDifference.jsx";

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
  const navigate = useNavigate();

  const handleTimesheetClick = (interactionID) => {
    navigate(
      `/activity/info?interactionID=${encodeURIComponent(interactionID)}`
    );
  };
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
            <TableCell
              sx={{
                ...cellLinkStyle,
                textTransform: "capitalize",
                textAlign: "left",
              }}
            >
              <span onClick={() => handleTimesheetClick(row?.interactionID)}>
                {row?.interactionSubject || ""}
              </span>
            </TableCell>
            <TableCell sx={cellLinkStyle}>
              {row?.interactionID ? (
                <Tooltip title={row?.interactionID}>
                  <span>
                    {row?.interactionID.substring(0, 12)}
                    {row?.interactionID.length > 12 && "..."}
                  </span>
                </Tooltip>
              ) : (
                ""
              )}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.status || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.relatedTo || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.relationId || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.companyId || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {getDateWithTime(row?.createdTime)}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.createdBy || ""}</TableCell>
            <TableCell align="center" sx={cellStyle}>
              <OpenInNewIcon
                onClick={() => handleTimesheetClick(row?.interactionID)}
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
