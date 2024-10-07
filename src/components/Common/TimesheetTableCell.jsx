import { TableCell } from "@mui/material";
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { postRecentlyViewed } from "../../utils/helper/PostRecentlyViewed";
import { TimesheetContext } from "../../context/TimesheetContext";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  borderLeft: "1px solid #ddd",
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
  const {getSlectedTimeSheetId} = useContext(TimesheetContext);

  const handleClick = (e, id) => {
    e.stopPropagation();
    getSlectedTimeSheetId(id);
    (async () => {
      await postRecentlyViewed(id, "timesheet");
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
