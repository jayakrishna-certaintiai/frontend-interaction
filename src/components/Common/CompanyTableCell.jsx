import React from "react";
import { useNavigate } from "react-router-dom";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { TableCell } from "@mui/material";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";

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

const CompanyTableCell = ({ id, name }) => {
  const navigate = useNavigate();

  const postRecentlyViewed = async (viewedId) => {
    const data = JSON.stringify({
      viewedId,
      viewedEntity: "company",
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

  const handleCompanyClick = (e, id) => {
    e.stopPropagation();

    (async () => {
      await postRecentlyViewed(id);
      navigate(`/clients/info?clientId=${encodeURIComponent(id)}`);
    })();
  };

  const hasAccess = useHasAccessToFeature("F005", "P000000004");

  return (
    <TableCell sx={hasAccess ? cellLinkStyle : cellStyle}>
      {hasAccess ? (
        <button
          style={{ all: "unset", cursor: "pointer" }}
          onClick={(e) => handleCompanyClick(e, id)}
        >
          {name}
        </button>
      ) : (
        name || ""
      )}
    </TableCell>
  );
};

export default React.memo(CompanyTableCell);
