import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import StarIcon from "@mui/icons-material/Star";
import StarOutlineIcon from "@mui/icons-material/StarOutline";
import {
  IconButton,
  TableBody,
  TableCell,
  TableRow,
  Tooltip,
} from "@mui/material";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDateWithTime } from "../../utils/helper/UpdateTimeDifference.jsx";
import NavigationWithId from "../Common/NavigationWithId.jsx";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "left",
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
              {getDateWithTime(row?.interactionTime) || ""}
            </TableCell>
            <TableCell
              sx={{
                ...cellLinkStyle,
                textAlign: "left",
              }}
            >
              {console.log(row?.interactionID)}
              <NavigationWithId
                route={`/activity/info?interactionID=${encodeURIComponent(
                  row?.interactionID
                )}`}
              >
                <span>{row?.interactionSubject || ""}</span>
              </NavigationWithId>
            </TableCell>
            <TableCell sx={cellStyle}>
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
            <TableCell sx={cellStyle}>
              {row?.interactionActivityType || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.status || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.relatedTo || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row?.relationId || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row?.interactionTo}</TableCell>
            <TableCell sx={cellLinkStyle}>
              {row?.interactionFrom || ""}
            </TableCell>
            <TableCell align="center" sx={cellLinkStyle}>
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
