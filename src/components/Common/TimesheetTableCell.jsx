import React from "react";
import { useNavigate } from "react-router-dom";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { TableCell } from "@mui/material";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 1,
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
  textAlign: "left",
};

const TimesheetTableCell = ({ id, name }) => {
  const navigate = useNavigate();

  const postRecentlyViewed = async (viewedId) => {
    const data = JSON.stringify({
      viewedId,
      viewedEntity: "timesheet",
      viewedUITime: new Date().toISOString(),
    });

    const config = {
      method: "post",
      url: `${BaseURL}/api/v1/recently-viewed/${localStorage.getItem(
        "userid"
      )}/create-recently-viewed`,
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };

    try {
      const response = await axios.request(config);
      console.log("Recently viewed posted successfully:", response.data);
    } catch (error) {
      console.error("Error posting recently viewed:", error);
    }
  };

  const handleClick = (e, id) => {
    e.stopPropagation();
    (async () => {
      await postRecentlyViewed(id);
      navigate(`/timesheets/details?timesheetId=${encodeURIComponent(id)}`);
    })();
  };

  const hasAccess = useHasAccessToFeature("F018", "P000000004");

  return (
    <TableCell sx={hasAccess ? cellLinkStyle : cellStyle}>
      {hasAccess ? (
        <button
          style={{ all: "unset", cursor: "pointer" }}
          onClick={(e) => handleClick(e, id)}
        >
          {name}
        </button>
      ) : (
        name || ""
      )}
    </TableCell>
  );
};

export default React.memo(TimesheetTableCell);
