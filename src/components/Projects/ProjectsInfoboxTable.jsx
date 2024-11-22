import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import ContactTableCell from "../Common/ContactTableCell";
import CompanyTableCell from "../Common/CompanyTableCell";
import AddIcon from "@mui/icons-material/Add";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Button, Tooltip, Typography } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import axios from "axios";
import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { GoDownload } from "react-icons/go";
import { BaseURL } from "../../constants/Baseurl";
import { PortfolioContext } from "../../context/PortfolioContext";
import ContactModal from "../Contacts/ContactModal";
import AddNoteModal from "../Projects/AddNoteModal";
import { useNavigate, useSearchParams } from "react-router-dom";
// import NewInteractionModal from "./NewInteractionModal";
import { Authorization_header } from "../../utils/helper/Constant";
import { CaseContext } from "../../context/CaseContext";

const styles = {
  boxStyle: {
    pl: 1,
    pt: -5,
    borderTop: "1px solid #E4E4E4",
  },
  tableStyle: {
    minWidth: 650,
    pb: -2,
  },
  tableHeadCell: {
    border: "none",
    paddingBottom: 0,
    fontWeight: 600,
    fontSize: "13px",
    whiteSpace: "nowrap",
    paddingTop: "10px",
  },
  tableRow: {
    "&:last-child td, &:last-child th": { border: 0 },
  },
  tableCell: {
    fontSize: "13px",
    whiteSpace: "nowrap",
    paddingTop: "0.1px",
    paddingLeft: "15px"
  },
  iconStyle: {
    backgroundColor: "#FD5707",
    borderRadius: "50%",
    color: "white",
    fontSize: "13px",
    ml: 1,
  },
  cellLinkStyle: {
    fontSize: "13px",
    whiteSpace: "nowrap",
    color: "#00A398",
    textDecoration: "underline",
    cursor: "pointer",
  },
  flexBox: {
    display: "flex",
    justifyContent: "space-between",
    overflowX: "auto",
    mt: "-30px",
    ml: "20px",
    mb: 1
  },
  paddingLeftBox: {
    p: -6,
    pt: -10
  },
  companyTypography: {
    display: "flex",
    alignItems: "center",
    fontSize: "13px",
    textTransform: "capitalize",
  },
  appleSpan: {
    fontSize: "17px",
    color: "#00A398",
  },
  appleIncTypography: {
    display: "flex",
    alignItems: "center",
    fontSize: "22px",
    fontWeight: 600,
    whiteSpace: "nowrap",
  },
  buttonGroup: {
    display: "flex",
    alignItems: "center",
    mt: -3,
    p: 1,
  },
  buttonStyle: {
    textTransform: "capitalize",
    borderRadius: "20px",
    backgroundColor: "#00A398",
    mr: 2,
    "&:hover": {
      backgroundColor: "#00A398",
    },
    whiteSpace: "nowrap",
    mt: 2.1
  },
  goDownloadIcon: {
    color: "white",
    borderRadius: "50%",
    backgroundColor: "#00A398",
    fontSize: "33px",
    padding: "5px",
    marginRight: "16px",
  },
  optionalIdentifierStyle: {
    color: "#FD5707",
    marginRight: "5px",
  },

  itemBox: (isSelected) => ({
    // display: "flex",
    // flexDirection: "column",
    // p: 1,
    // backgroundColor: isSelected ? "rgba(0, 163, 152, 0.1)" : "white",
    // borderBottom: "1px solid #E4E4E4",
    // cursor: "pointer",
  }),
  companyTypography: {
    fontWeight: 600,
  },
  detailBox: {
    justifyContent: "space-between",
    display: "flex",
  },
  detailText: {
    fontSize: "13px",
  },
};

const theme = createTheme({
  components: {
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: "white",
          color: "black",
          border: "1px solid black",
        },
      },
    },
  },
});

function ProjectsInfoboxTable({ info, onSelectedChange,
  page,
  projectId,
  comId,
  fetchCompanyContacts,
  data, onItemSelected }) {
  const handleClick = (tab) => {
    onSelectedChange(tab);
  };

  const formatCurrency = (amount, locale = 'en-US', currencySymbol = 'USD') => {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencySymbol,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };
  const [modalOpen, setModalOpen] = useState(false);
  const [noteModal, setNoteModal] = useState(false);
  const [interactionModal, setInteractionModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { handleSelectedCase } = React.useContext(CaseContext);
  const specificId = useMemo(() => searchParams.get(page + "Id"), [searchParams, page]);
  const itemRefs = useRef([]);
  const handleSelect = (index) => {
    const idKey =
      page === "workbench"
        ? "reconcileId"
        : page === "activity"
          ? "interactionID"
          : page === "cases"
            ? "caseId"
            : `${page}Id`;
    const selectedId = data?.[index]?.[idKey];
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set(page + "Id", selectedId);
    navigate(`?${newSearchParams.toString()}`, { replace: true });
    setSelectedIndex(index);
    const sCase = data.filter((item, i) => i === index);
    handleSelectedCase(sCase[0]);
  };

  const initialIndex = useMemo(() => {
    if (!data || data.length === 0) return -1;
    const idKey =
      page === "workbench"
        ? "reconcileId"
        : page === "activity"
          ? "interactionID"
          : page === "cases"
            ? "caseId"
            : `${page}Id`;
    if (specificId) {
      return data.findIndex((item) => item?.[idKey] === specificId);
    }
    return 0;
  }, [data, specificId, page]);

  const [selectedIndex, setSelectedIndex] = useState(initialIndex);

  useEffect(() => {
    setSelectedIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (data && data.length > 0) {
      if (specificId) {
        const idKey =
          page === "workbench"
            ? "reconcileId"
            : page === "activity"
              ? "interactionID"
              : page === "cases"
                ? "caseId"
                : `${page}Id`;
        const newIndex = data.findIndex((item) => item[idKey] === specificId);
        setSelectedIndex(newIndex >= 0 ? newIndex : 0);
      } else {
        setSelectedIndex(0);
      }
    }
  }, [data, specificId, page]);

  useEffect(() => {
    if (selectedIndex >= 0 && itemRefs.current[selectedIndex]) {
      itemRefs.current[selectedIndex].scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [selectedIndex]);

  // Prevent scroll event from bubbling up
  const handleContainerScroll = (event) => {
    event.stopPropagation();
  };
  const { portfolioFilters, setPortfolioFilters, setIsPortfolioFilterApplied } =
    useContext(PortfolioContext);

  const addContact = async (contactInfo) => {
    const apiUrl = `${BaseURL}/api/v1/contacts/${localStorage.getItem(
      "userid"
    )}/${comId}/create-contact`;

    try {
      const response = await axios.post(apiUrl, contactInfo, Authorization_header());
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const handleAddContact = async (contactInfo) => {
    toast
      .promise(addContact(contactInfo), {
        loading: "Adding New Employee...",
        success: (data) => data?.message || "Employee added successfully",
        error: (error) =>
          error.response?.data?.error?.message || "Failed to add Employee.",
      })
      .then(() => {
        fetchCompanyContacts();
      })
      .catch((error) => {
        console.error("Employee addition failed:", error);
      });
  };
  const companyId = searchParams.get("companyId");
  useEffect(() => {
    setSelectedIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (data && data?.length > 0 && selectedIndex >= 0 && onItemSelected) {
      onItemSelected(data[selectedIndex]);
    }
  }, [selectedIndex, onItemSelected, data]);
  return (
    <>
      <Box sx={styles.containerBox} onScroll={handleContainerScroll}>
        {data?.map((item, index) => (
          <Box
            ref={(el) => (itemRefs.current[index] = el)}
            sx={styles.itemBox(selectedIndex === index)}
            key={index}
            onClick={() => handleSelect(index)}
          >
          </Box>
        ))}
      </Box>
      <Box sx={{ display: "flex", alignItems: "left", justifyContent: "left", mt: "-30px" }}>
        <Box sx={{ display: "flex", alignItems: "left", ml: 2 }}>
          <Typography
            sx={{
              ...styles.appleIncTypography,
              color: "#FD5707",
              fontSize: "20px",
            }}
          >
            <span style={styles.appleSpan}>
              {`${info?.projectCode?.toLocaleString('en-US') || ""}`}{" "}
              <ChevronRightIcon sx={{ fontSize: "22px", mb: -0.5 }} />
            </span>
            {projectId && (
              <span style={{ ...styles.optionalIdentifierStyle }}>{projectId} - </span>
            )}
            {`${info?.projectName?.toLocaleString('en-US') || ""}`}
          </Typography>
        </Box>
        <Box sx={{ ml: "20em", textAlign: "center" }}>
          <Typography
            sx={{
              ...styles.appleSpan,
              border: "none",
              fontSize: "17px",
              fontWeight: "545",
            }}
          >
            Account - {`${info?.companyName?.toLocaleString('en-US') || ""}`}
          </Typography>
        </Box>
      </Box>
      <Box sx={styles.boxStyle}>
        <TableContainer>
          <Table sx={{ ...styles.tableStyle }} aria-label="simple table">
            <TableHead>
              <TableRow>
                {/* <TableCell sx={styles.tableHeadCell}>Account</TableCell> */}
                <TableCell sx={styles.tableHeadCell}>Fiscal Year</TableCell>
                <TableCell sx={styles.tableHeadCell}>SPOC Name</TableCell>
                <TableCell sx={styles.tableHeadCell}>Survey Status</TableCell>
                <TableCell sx={styles.tableHeadCell}>Project Status</TableCell>
                <TableCell sx={styles.tableHeadCell}>FTE Cost</TableCell>
                <TableCell sx={styles.tableHeadCell}>Sub-Con Cost</TableCell>
                <TableCell sx={styles.tableHeadCell}>Total Cost</TableCell>
                <TableCell sx={styles.tableHeadCell}>FTE Hours</TableCell>
                <TableCell sx={styles.tableHeadCell}>Sub-Con Hours</TableCell>
                <TableCell sx={styles.tableHeadCell}>Total Hours</TableCell>
                <TableCell sx={styles.tableHeadCell}>QRE Potential(%)</TableCell>
                <TableCell sx={styles.tableHeadCell}>QRE Adjustment(%)</TableCell>
                <TableCell sx={styles.tableHeadCell}>QRE Final(%)</TableCell>
                <TableCell sx={styles.tableHeadCell}>Claims Form Status</TableCell>
                <TableCell sx={styles.tableHeadCell}>Final Review Status</TableCell>
                <TableCell sx={styles.tableHeadCell}>Technical Interview Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={{ ...styles.tableCell, color: "#FD5707" }}>
                  {info?.fiscalYear ? `FY ${+(info?.fiscalYear) - 1}-${info?.fiscalYear.slice(-2)}` : ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.spocName || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.surveyStatus || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_project_status || ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell }}>
                  {info?.s_fte_cost !== undefined ? formatCurrency(info?.s_fte_cost, 'en-US') : ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell }}>
                  {info?.s_subcon_cost !== undefined ? formatCurrency(info?.s_subcon_cost, 'en-US') : ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell }}>
                  {info?.s_total_project_cost !== undefined ? formatCurrency(info?.s_total_project_cost, 'en-US') : ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell }}>
                  {info?.s_fte_hours}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell }}>
                  {info?.s_subcon_hours}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell }}>
                  {info?.s_total_hours}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell, color: "#FD5707" }}>
                  {info?.rndPotential?.toFixed(2).toLocaleString('en-US') || ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell, color: "#FD5707" }}>
                  {info?.s_rnd_adjustment?.toFixed(2).toLocaleString('en-US') || ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell, color: "#FD5707" }}>
                  {info?.rndFinal?.toFixed(2).toLocaleString('en-US') || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_claims_form_status || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_final_review_status || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_technical_interview_status || ""}
                </TableCell>

                {/* <TableCell sx={styles.tableCell}>
                  {`${info?.totalEfforts?.toLocaleString('en-US') || ""}`}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell, color: "#FD5707" }}>
                  {info?.rndPotential?.toFixed(2).toLocaleString('en-US') || ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell, color: "#FD5707" }}>
                  {info?.totalCosts !== undefined ? formatCurrency(info?.totalCosts, 'en-US') : ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell, color: "#FD5707" }}>
                  {info?.totalRnDCosts !== undefined ? formatCurrency(info?.totalRnDCosts, 'en-US') : ""}
                </TableCell>
                <CompanyTableCell id={info?.companyId} name={info?.companyName} />
                <TableCell sx={{ ...styles.tableCell, color: "#FD5707" }}>
                  {info?.qrePercentage?.toFixed(2).toLocaleString('en-US') || ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell, color: "#00A398", textAlign: "left" }}>
                  {info?.fteCost ? formatCurrency(info?.fteCost, "en-US", info?.currency || "USD") : ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell, color: "#00A398", textAlign: "left" }}>
                  {info?.subconCost ? formatCurrency(info?.subconCost, "en-US", info?.currency || "USD") : ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell, color: "#00A398", textAlign: "left" }}>
                  {info?.fteQRE ? formatCurrency(info?.fteQRE, "en-US", info?.currency || "USD") : ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell, color: "#00A398", textAlign: "left" }}>
                  {info?.subconQRE ? formatCurrency(info?.subconQRE, "en-US", info?.currency || "USD") : ""}
                </TableCell> */}
              </TableRow>
            </TableBody>
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>QRE - FTE</TableCell>
                <TableCell sx={styles.tableHeadCell}>QRE - Sub-Con</TableCell>
                <TableCell sx={styles.tableHeadCell}>QRE - Total</TableCell>
                <TableCell sx={styles.tableHeadCell}>QRE Credits</TableCell>
                <TableCell sx={styles.tableHeadCell}>Last Updated Date</TableCell>
                <TableCell sx={styles.tableHeadCell}>Last Updated By</TableCell>
                <TableCell sx={styles.tableHeadCell}>Data Gathering</TableCell>
                <TableCell sx={styles.tableHeadCell}>Pending Data</TableCell>
                <TableCell sx={styles.tableHeadCell}>Timesheet Status</TableCell>
                <TableCell sx={styles.tableHeadCell}>Employee Cost Status</TableCell>
                <TableCell sx={styles.tableHeadCell}>Subcon Cost Status</TableCell>
                <TableCell sx={styles.tableHeadCell}>SPOC Email</TableCell>
                <TableCell sx={styles.tableHeadCell}>Survey Sent Date</TableCell>
                <TableCell sx={styles.tableHeadCell}>Survey Reminder Sent Date</TableCell>
                <TableCell sx={styles.tableHeadCell}>Survey Response Date</TableCell>
                <TableCell sx={styles.tableHeadCell}>Interaction Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={{ ...styles.tableCell }}>
                  {info?.s_fte_qre_cost !== undefined ? formatCurrency(info?.s_fte_qre_cost, 'en-US') : ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell }}>
                  {info?.s_subcon_qre_cost !== undefined ? formatCurrency(info?.s_subcon_qre_cost, 'en-US') : ""}
                </TableCell>
                <TableCell sx={{ ...styles.tableCell }}>
                  {info?.s_qre_cost !== undefined ? formatCurrency(info?.s_qre_cost, 'en-US') : ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_rd_credits}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_last_updated_timestamp ? info.s_last_updated_timestamp.split('T')[0] : ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_last_updated_by || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_data_gathering || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_pending_data || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_timesheet_status || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_fte_cost_status || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_subcon_cost_status || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.spocEmail || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.surveySentDate ? info?.surveySentDate.split('T')[0] : ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.reminderSentDate ? info?.reminderSentDate.split('T')[0] : ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.surveyResponseDate ? info?.surveyResponseDate.split('T')[0] : ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.s_interaction_status}
                </TableCell>


                {/* <TableCell sx={styles.tableCell}>56
                  {info?.rndCredits ? formatCurrency(info?.totalQRE, "en-US", info?.currency || "USD") : ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.projectStatus}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.surveyStatus}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.timesheetStatus}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.FTEExpenseStatus}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.subconExpenseStatus}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.lastUpdatedBy}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.lastUpdatedDate}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.dataGathering}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.pendingData}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.notes}
                </TableCell> */}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default ProjectsInfoboxTable;