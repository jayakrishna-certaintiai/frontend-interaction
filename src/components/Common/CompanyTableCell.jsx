import { TableCell } from "@mui/material";
import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { postRecentlyViewed } from "../../utils/helper/PostRecentlyViewed";
import { ClientContext } from "../../context/ClientContext";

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

const CompanyTableCell = ({ id, name, sCase }) => {
  const navigate = useNavigate();
  const { handleSelectedItem, fetchCompanyDetails } = React.useContext(ClientContext);
  const [searchParams] = useSearchParams();
  const companyId = searchParams.get("companyId");

  const handleClick = (e, id, sCase) => {
    e.stopPropagation();
    handleSelectedItem(sCase);
    fetchCompanyDetails(sCase.companyId);
    (async () => {
      await postRecentlyViewed(id, "company");
      navigate(`/accounts/info?companyId=${encodeURIComponent(id)}`);
    })();
  };

  const hasAccess = useHasAccessToFeature("F005", "P000000004");

  return (
    <TableCell sx={hasAccess ? cellLinkStyle : cellStyle}>
      {hasAccess ? (
        <button
          style={{ all: "unset", cursor: "pointer" }}
          onClick={(e) => handleClick(e, id, sCase)}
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
