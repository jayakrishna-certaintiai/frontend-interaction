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
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDateWithTime } from "../../utils/helper/UpdateTimeDifference.jsx";
import NavigationWithId from "../Common/NavigationWithId.jsx";
import OpenIconButton from "../button/OpenIconButton.jsx";
import { BaseURL } from "../../constants/Baseurl.jsx";
import axios from "axios";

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
  const [starredInteractions, setStarredInteractions] = useState(new Set());

  const handleActivityClick = (interactionID) => {
    navigate(`/activity/info?activityId=${encodeURIComponent(interactionID)}`);
  };

  const [starredRows, setStarredRows] = useState([]);
  useEffect(() => {
    const initialStarredInteractions = new Set();
    data?.forEach((row) => {
      if (row?.IsStarred) {
        initialStarredInteractions?.add(row?.interactionID);
      }
    });
    setStarredInteractions(initialStarredInteractions);
  }, [data]);

  const handleStarClick = async (
    interactionID,
    companyId,
    isCurrentlyStarred
  ) => {
    const userId = localStorage.getItem("userid");
    const newStarredStatus = !isCurrentlyStarred; 
    const apiUrl = `${BaseURL}/api/v1/interactions/${userId}/${companyId}/${interactionID}`;

    try {
      await axios.put(apiUrl, {
        IsStarred: newStarredStatus ? 1 : 0,
      });

      setStarredInteractions((prev) => {
        const updated = new Set(prev);
        if (newStarredStatus) {
          updated.add(interactionID);
        } else {
          updated.delete(interactionID);
        }
        return updated;
      });
    } catch (error) {
      console.error("Failed to update starred status:", error);
    }
  };

  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>
              <IconButton
                onClick={() =>
                  handleStarClick(
                    row?.interactionID,
                    row?.companyId,
                    starredInteractions.has(row?.interactionID)
                  )
                }
              >
                {starredInteractions?.has(row?.interactionID) ? (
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
              <NavigationWithId
                route={`/activity/info?activityId=${encodeURIComponent(
                  row?.interactionID
                )}`}
              >
                <span>{row?.interactionSubject || ""}</span>
              </NavigationWithId>
            </TableCell>
            {/* <TableCell sx={cellStyle}>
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
            </TableCell> */}
            <TableCell sx={cellStyle}>
              {row?.interactionActivityType || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.status || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.relatedTo || ""}</TableCell>
            {/* <TableCell sx={cellLinkStyle}>{row?.relationId || ""}</TableCell> */}
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              {row?.interactionTo}
            </TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              {row?.interactionFrom || ""}
            </TableCell>
            <TableCell align="center" sx={cellLinkStyle}>
              <NavigationWithId
                route={`/activity/info?activityId=${encodeURIComponent(
                  row?.interactionID
                )}`}
              >
                <OpenIconButton />
              </NavigationWithId>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ActivityTabTableBody;
