import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TableBody,
  TableCell,
  TableRow,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import ContactDeleteModal from "./ContactDeleteModal";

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
};

const menuitemStyle = {
  mx: 0.5,
  fontSize: "15px",
  "&:hover": { backgroundColor: "rgba(253, 87, 7, 0.1)" },
};

function ContactsTableBody({ data, currentPage, itemsPerPage }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleClick = (event, rowId) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const navigate = useNavigate();

  const handleContactClick = (companyId) => {
    navigate(`/contacts/info?contactId=${encodeURIComponent(companyId)}`);
  };

  const handleCompanyClick = (companyId) => {
    navigate(`/companies/info?clientId=${encodeURIComponent(companyId)}`);
  };

  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>
              {(currentPage - 1) * itemsPerPage + rowIndex + 1 || ""}
            </TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <span onClick={() => handleContactClick(row?.contactId)}>
                {row?.firstName && row?.lastName
                  ? row.firstName + " " + row.lastName
                  : ""}
              </span>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.employeeTitle || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>
              <span onClick={() => handleCompanyClick(row?.companyId)}>
                {row?.companyName || ""}
              </span>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.phone || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.email || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.companyId && (
                <>
                  <IconButton
                    onClick={(e) => handleClick(e, row.companyId)}
                    sx={{ padding: 0 }}
                  >
                    <MoreVertIcon sx={{ color: "#9F9F9F" }} />
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleClose}
                  >
                    <MenuItem
                      onClick={() => {
                        setModalOpen(!modalOpen);
                        handleClose();
                      }}
                      sx={menuitemStyle}
                    >
                      <DeleteForeverIcon sx={{ fontSize: "23px", mr: 0.5 }} />
                      Delete
                    </MenuItem>
                  </Menu>
                  <ContactDeleteModal
                    open={modalOpen}
                    handleClose={handleModalClose}
                  />
                </>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ContactsTableBody;
