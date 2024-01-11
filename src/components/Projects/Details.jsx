import React, { useState } from "react";
import UpdationDetails from "../Common/UpdationDetails";
import {
  Box,
  InputBase,
  InputLabel,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AddIcon from "@mui/icons-material/Add";

const styles = {
  mainBox: {
    borderTop: "1px solid #E4E4E4",
    p: 1,
  },
  textStyle: { fontWeight: 600, px: 2, mt: 1 },
  flexBox: {
    display: "flex",
    flexDirection: "column",
    borderBottom: "1px solid #E4E4E4",
  },
  flexBoxItem: {
    display: "flex",
    justifyContent: "space-between",
    mt: 1,
    gap: 2,
    px: 2,
  },
  label: {
    color: "#404040",
    fontSize: "14px",
  },
  inputBase: {
    borderRadius: "20px",
    height: "40px",
    border: "1px solid #E4E4E4",
    pl: 1,
    mb: 0.5,
  },
  expandMoreIcon: {
    borderRadius: "50%",
    fontSize: "15px",
    backgroundColor: "#404040",
    color: "white",
    mr: 1,
    transition: "transform 0.3s ease",
  },
};

function Details({ data }) {
  const [visibility, setVisibility] = useState({
    contact: false,
    additionalDetails: false,
    milestones: false,
  });

  const toggleVisibility = (key) => {
    setVisibility((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };
  console.log(data);
  return (
    <>
      <Box sx={styles.mainBox}>
        <UpdationDetails />
      </Box>

      <Box sx={styles.flexBox}>
        <Typography sx={{ ...styles.textStyle, mt: 0 }}>Basic</Typography>
        <Box sx={styles.flexBoxItem}>
          <Box>
            <InputLabel sx={styles.label}>Project Name</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={data?.projectName || ""}
              disabled
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>Project ID</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={data?.projectId || ""}
              disabled
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>Status</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={data?.status || ""}
              disabled
            />
          </Box>
        </Box>
        <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
          <Box>
            <InputLabel sx={styles.label}>Company</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={data?.companyId || ""}
              disabled
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>Portfolio</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={data?.projectId || ""}
              disabled
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>Project Manager</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={data?.projectManager || ""}
              disabled
            />
          </Box>
        </Box>
        <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
          <Box>
            <InputLabel sx={styles.label}>Project Type</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={data?.description || ""}
              disabled
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>Industry</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={data?.projectName || ""}
              disabled
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>Accounting Year</InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={data?.startDate || ""}
              disabled
            />
          </Box>
        </Box>
        <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
          <Box>
            <InputLabel sx={styles.label}>
              Employee Blended Rate Per Hour
            </InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
              value={10 || ""}
              disabled
            />
          </Box>
        </Box>
      </Box>

      {/* Contact */}
      <Box sx={styles.flexBox}>
        <Typography
          sx={styles.textStyle}
          onClick={() => toggleVisibility("contact")}
        >
          <ExpandMoreIcon
            sx={{
              ...styles.expandMoreIcon,
              transform: visibility.contact ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
          Project Timeline
        </Typography>
        {visibility.contact && (
          <>
            <Box sx={styles.flexBoxItem}>
              <Box>
                <InputLabel sx={styles.label}>Kickoff</InputLabel>
                <InputBase
                  type="text"
                  sx={styles.inputBase}
                  value={10 || ""}
                  disabled
                />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>Deadline</InputLabel>
                <InputBase
                  type="text"
                  sx={styles.inputBase}
                  value={10 || ""}
                  disabled
                />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>Planned Duration</InputLabel>
                <InputBase
                  type="text"
                  sx={styles.inputBase}
                  value={10 || ""}
                  disabled
                />
              </Box>
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <Box>
                <InputLabel sx={styles.label}>Actual Start Date</InputLabel>
                <InputBase
                  type="text"
                  sx={styles.inputBase}
                  value={data?.startDate || ""}
                  disabled
                />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>Actual End Date</InputLabel>
                <InputBase
                  type="text"
                  sx={styles.inputBase}
                  value={data?.endDate || ""}
                  disabled
                />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>Actual Duration</InputLabel>
                <InputBase
                  type="text"
                  sx={styles.inputBase}
                  value={0 || ""}
                  disabled
                />
              </Box>
            </Box>
          </>
        )}
      </Box>

      {/* Additional Details */}

      <Box sx={{ ...styles.flexBox }}>
        <Typography
          sx={styles.textStyle}
          onClick={() => toggleVisibility("additionalDetails")}
        >
          <ExpandMoreIcon
            sx={{
              ...styles.expandMoreIcon,
              transform: visibility.additionalDetails
                ? "rotate(180deg)"
                : "rotate(0deg)",
            }}
          />
          Additional Details
        </Typography>
        {visibility.additionalDetails && (
          <Box sx={{ px: 2, mt: 1 }}>
            <InputLabel sx={styles.label}>Description</InputLabel>
            <TextField
              multiline
              rows={1}
              sx={{ width: "100%", mb: 1 }}
              InputProps={{
                style: {
                  borderRadius: "20px",
                },
              }}
              value={data?.description || ""}
              disabled
            />
            <InputLabel sx={styles.label}>Nature of Project</InputLabel>
            <TextField
              multiline
              rows={1}
              sx={{ width: "100%", mb: 1 }}
              InputProps={{
                style: {
                  borderRadius: "20px",
                },
              }}
              value={data?.status || ""}
              disabled
            />
            <InputLabel sx={styles.label}>Technologies to be used</InputLabel>
            <TextField
              multiline
              rows={1}
              sx={{ width: "100%", mb: 1 }}
              InputProps={{
                style: {
                  borderRadius: "20px",
                },
              }}
              value={data?.notes || ""}
              disabled
            />
            <InputLabel sx={styles.label}>Accomplishment Criteria</InputLabel>
            <TextField
              multiline
              rows={1}
              sx={{ width: "100%", mb: 1 }}
              InputProps={{
                style: {
                  borderRadius: "20px",
                },
              }}
              value={"N/A" || ""}
              disabled
            />
          </Box>
        )}
      </Box>

      <Box sx={{ ...styles.flexBox, border: "none" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            sx={styles.textStyle}
            onClick={() => toggleVisibility("milestones")}
          >
            <ExpandMoreIcon
              sx={{
                ...styles.expandMoreIcon,
                transform: visibility.milestones
                  ? "rotate(180deg)"
                  : "rotate(0deg)",
              }}
            />
            Milestones
          </Typography>
          {visibility.milestones && (
            <Button sx={{ color: "#00A398", textTransform: "capitalize" }}>
              <AddIcon style={styles.iconStyle} />
              Add Milestone
            </Button>
          )}
        </Box>
        {visibility.milestones && (
          <>
            <Box sx={styles.flexBoxItem}>
              <Box>
                <InputLabel sx={styles.label}>Milestone Name</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>Start Date</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>End Date</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
            </Box>
            <Box sx={styles.flexBoxItem}>
              <Box>
                <InputLabel sx={styles.label}>Milestone Name</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>Start Date</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>End Date</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
            </Box>
            <Box sx={styles.flexBoxItem}>
              <Box>
                <InputLabel sx={styles.label}>Milestone Name</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>Start Date</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>End Date</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
            </Box>
          </>
        )}
      </Box>
    </>
  );
}

export default Details;
