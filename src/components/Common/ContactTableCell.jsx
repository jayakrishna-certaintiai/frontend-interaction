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

  const handleClick = (id) => {
    console.log(id);
    (async () => {
      await postRecentlyViewed(id, "contact");
      navigate(`/contacts/info?contactId=${id}`);
    })();
  };

  const hasAccess = useHasAccessToFeature("F033", "P000000004");

  return (
    <TableCell sx={hasAccess ? cellLinkStyle : cellStyle}>
      {hasAccess ? (
        <Tooltip
          style={{ all: "unset", cursor: "pointer" }}
          title={name?.length > 15 ? name : ''}
          onClick={() => handleClick(id)}
        >
          {name?.length > 15 ? `${name?.substring(0, 15)}...` : name}
        </Tooltip>
      ) : (
        name || ""
      )}
    </TableCell>
  );
};

export default React.memo(ContactTableCell);
