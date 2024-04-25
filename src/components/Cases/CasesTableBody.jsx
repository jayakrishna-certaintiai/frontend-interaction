import { Box, SvgIcon, TableBody, TableCell, TableRow } from "@mui/material";
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import React from "react";
import CompanyTableCell from "../Common/CompanyTableCell";
import CasesTableCell from "../Common/CasesTableCell";
import ContactTableCell from "../Common/ContactTableCell";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import NewInteractionModal from "../Common/NewInteractionModal";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";
import toast, { Toaster } from "react-hot-toast";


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
  [ `& .${tooltipClasses.tooltip}` ]: {
    backgroundColor: theme.palette.common.white,
    color: 'rgba(0, 0, 0, 0.87)',
    fontWeight: 400,
    boxShadow: theme.shadows[ 5 ],
    fontSize: 12,
  },
}));

function CasesTableBody({ data }) {

  const [ interactionOpen, setinteractionOpen ] = React.useState(false);
  const [ selectedEmail, setSelectedEmail ] = React.useState("");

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

  const handleSendMail = async (recieversEmail, description, subject, cc) => {
    console.log("reciever's email :", recieversEmail, "/n Description :", description, "/n Subject :", subject, "/n CC :", cc);
    handleModalClose("abc");
    try {
      toast.loading("Sending an Email...");
      const res = await axios.post(`${BaseURL}/api/v1/case/${localStorage.getItem(
        "userid"
      )}/mail`, { toMail: recieversEmail, subject: subject, message: description, ccMails: cc });
      toast.dismiss();
      toast.success("Email has been sent...");
    } catch (error) {
      toast.dismiss();
      toast.error(error?.message || "Failed to send Email. Server error!");
      console.error(error);
    }
  }
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <CasesTableCell name={row?.caseCode} id={row?.caseId} sCase={row} />
            <TableCell sx={cellStyle}>
              {row?.status}
            </TableCell>
            <TableCell sx={cellStyle}>{row.caseType || ""} <span>
              <LightTooltip title={row?.caseTypeDescription || "R&D Claims Cases in Certainti.Ai  process a streamlined platform to assist businesses in preparing their R&D claims effectively. You can now easily compile and organize the necessary documentation and information required for your R&D claims in a simple process, guiding you. This ensures that your R&D claims are thorough and well-supported, increasing your chances of qualifying for valuable tax credits and other financial incentives offered by the government. Certainti.Ai  empowers businesses to maximize their potential benefits from R&D investments while minimizing the administrative burden of claim preparation."}>
                <InfoOutlinedIcon
                  fontSize="small"
                  sx={{ mb: "-5px", color: "#00A398", cursor: "pointer" }}
                  onMouseOver={handleInfoBoxHover}
                /></LightTooltip>
              {/* <Tooltip title={row?.caseTypeDescription || "R&D Claims Cases in Certainti.Ai  process a streamlined platform to assist businesses in preparing their R&D claims effectively. You can now easily compile and organize the necessary documentation and information required for your R&D claims in a simple process, guiding you. This ensures that your R&D claims are thorough and well-supported, increasing your chances of qualifying for valuable tax credits and other financial incentives offered by the government. Certainti.Ai  empowers businesses to maximize their potential benefits from R&D investments while minimizing the administrative burden of claim preparation."}>
                <InfoOutlinedIcon
                  fontSize="small"
                  sx={{ mb: "-5px", color: "grey", cursor: "pointer" }}
                  onMouseOver={handleInfoBoxHover}
                />
              </Tooltip> */}
            </span></TableCell>
            <CompanyTableCell id={row.companyId} name={`${row?.companyName}`} />
            <TableCell sx={cellStyle} >{row?.countryName.charAt(0).toUpperCase() + row?.countryName.slice(1) || ""}</TableCell>
            <ContactTableCell id={row.contactId} name={`${row?.contactName || ""}`} />
            <TableCell sx={cellStyle}  >{row?.caseRoleName || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, textDecoration: "underline", cursor: "pointer" }} onClick={() => handleUploadClick(row.email)} selectedEmail={selectedEmail}>{row?.email || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>{row?.caseOwnerName}</TableCell>
            <TableCell sx={cellStyle}>{row.createdOn}</TableCell>
          </TableRow>
        ))}
      </TableBody >
      <NewInteractionModal open={interactionOpen} handleClose={handleModalClose} recieversEmail={selectedEmail} handleSendMail={handleSendMail} />
    </>
  );
}

export default CasesTableBody;
