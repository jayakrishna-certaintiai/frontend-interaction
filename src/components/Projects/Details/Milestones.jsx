import React, { useState } from "react";
import {
  Box,
  Button,
  InputBase,
  InputLabel,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import FormatDatetime from "../../../utils/helper/FormatDatetime";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const styles = {
  flexBox: {
    display: "flex",
    flexDirection: "column",
    borderBottom: "1px solid #E4E4E4",
    px: 2,
    mt:1
  },
  flexBoxItem: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 2,
    mt: 1,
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
  textStyle: {
    fontWeight: 600,
    // mt: 1,
  },
  addButton: {
    color: "#00A398",
    textTransform: "capitalize",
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

function Milestones({ milestones, onAddMilestoneClick }) {
  const [visibility, setVisibility] = useState(false);

  const toggleVisibility = () => {
    setVisibility((prevVisibility) => !prevVisibility);
  };

  return (
    <Box sx={styles.flexBox}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography sx={styles.textStyle} onClick={toggleVisibility}>
            <ExpandMoreIcon
              sx={{
                ...styles.expandMoreIcon,
                transform: visibility ? "rotate(180deg)" : "rotate(0deg)",
              }}
            />
          Milestones
        </Typography>
        {visibility && (
          <Button
            sx={styles.addButton}
            startIcon={<AddIcon />}
            onClick={onAddMilestoneClick}
          >
            Add Milestone
          </Button>
        )}
      </Box>
      {visibility && (
        <>
          {milestones?.length > 0 ? (
            milestones?.map((milestone, index) => (
              <Box sx={styles.flexBoxItem} key={index}>
                <Box>
                  <InputLabel sx={styles.label}>Milestone Name</InputLabel>
                  <InputBase
                    type="text"
                    sx={styles.inputBase}
                    value={milestone.milestoneName || ""}
                    disabled
                  />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>Start Date</InputLabel>
                  <InputBase
                    type="text"
                    sx={styles.inputBase}
                    value={FormatDatetime(milestone.startDate) || ""}
                    disabled
                  />
                </Box>
                <Box>
                  <InputLabel sx={styles.label}>End Date</InputLabel>
                  <InputBase
                    type="text"
                    sx={styles.inputBase}
                    value={FormatDatetime(milestone.endDate) || ""}
                    disabled
                  />
                </Box>
              </Box>
            ))
          ) : (
            <Typography sx={{ fontSize: "13px", mt: 1, px: 1 }}>
              No milestones added.
            </Typography>
          )}
        </>
      )}
    </Box>
  );
}

export default Milestones;
