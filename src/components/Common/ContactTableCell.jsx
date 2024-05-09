import { TableCell, Tooltip } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { postRecentlyViewed } from "../../utils/helper/PostRecentlyViewed";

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

const ContactTableCell = ({ id, name }) => {
  const navigate = useNavigate();

  const handleClick = (e, id) => {
    e.stopPropagation();
    (async () => {
      await postRecentlyViewed(id, "contact");
      navigate(`/contacts/info?contactId=${encodeURIComponent(id)}`);
    })();
  };

  const hasAccess = useHasAccessToFeature("F033", "P000000004");

  return (
    <TableCell sx={hasAccess ? cellLinkStyle : cellStyle}>
      {hasAccess ? (
        <Tooltip title={name?.length > 15 ? name : ''}>
          <button
            style={{ all: "unset", cursor: "pointer" }}
            onClick={(e) => handleClick(e, id)}
          >
            {name?.length > 15 ? `${name?.substring(0, 15)}...` : name}
          </button>
        </Tooltip>
      ) : (
        name || ""
      )}
    </TableCell>
  );
};

export default React.memo(ContactTableCell);
