import { TableBody, TableCell, TableRow } from "@mui/material";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";
import React from "react";
import ContactTableCell from "../../Common/ContactTableCell";
import NewInteractionModal from "../../Common/NewInteractionModal";
import axios from "axios";
import { BaseURL } from "../../../constants/Baseurl";
import toast, { Toaster } from "react-hot-toast";
import { CaseContext } from "../../../context/CaseContext";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 1,
};

const LightTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.white,
    color: "rgba(0, 0, 0, 0.87)",
    fontWeight: 400,
    boxShadow: theme.shadows[5],
    fontSize: 12,
  },
}));

function CaseContactDetails({ data }) {
  const [interactionOpen, setinteractionOpen] = React.useState(false);
  const [selectedEmail, setSelectedEmail] = React.useState("");

  const handleInfoBoxHover = () => {
    console.log("InfoBox hovered");
  };

  const handleUploadClick = (val) => {
    console.log("Opening email modal", val);
    setSelectedEmail(val);
    setinteractionOpen(true);
  };

  const handleModalClose = (value) => {
    setinteractionOpen(false);
    // handleClose();
  };
  // const { detailedCase } = React.useContext(CaseContext);

  const handleSendMail = async (recieversEmail, description, subject, cc) => {
    console.log(
      "reciever's email :",
      recieversEmail,
      "/n Description :",
      description,
      "/n Subject :",
      subject,
      "/n CC :",
      cc
    );
    handleModalClose("abc");
    try {
      toast.loading("Sending an Email...");
      const res = await axios.post(
        `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/mail`,
        {
          toMail: recieversEmail,
          subject: subject,
          message: description,
          ccMails: cc,
        }
      );
      toast.dismiss();
      toast.success("Email has been sent...");
    } catch (error) {
      toast.dismiss();
      toast.error(error?.message || "Failed to send Email. Server error!");
      console.error(error);
    }
  };
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <ContactTableCell
              id={row?.contactId}
              name={`${row?.contactName || ""}`}
            />
            <TableCell
              sx={{
                ...cellStyle,
                textDecoration: "underline",
                cursor: "pointer",
              }}
              onClick={() => handleUploadClick(row?.email)}
              selectedEmail={selectedEmail}
            >
              {row?.email || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.caseTitle || ""} </TableCell>
            <TableCell sx={cellStyle}>{row?.caseRoleName || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.casePhone || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>
              {row?.caseOwnerName}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.casePhone || ""}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <NewInteractionModal
        open={interactionOpen}
        handleClose={handleModalClose}
        recieversEmail={selectedEmail}
        handleSendMail={handleSendMail}
      />
    </>
  );
}

export default CaseContactDetails;
