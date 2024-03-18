
import { useState } from "react";
import EditableInput from "../../Common/EditableInput";
import { Box, Typography, Button } from "@mui/material";


const ResetPassword = () =>{
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmNewPassword, setConfirmNewPasssword] = useState("");
    const styles = {
        tabContainer: {
          display: "flex",
          width: "98%",
          mx: "auto",
          gap: "20px",
        },
        buttonStyle2: {
            textTransform: "capitalize",
            borderRadius: "20px",
            backgroundColor: "#9F9F9F",
            mr: 2,
            "&:hover": {
              backgroundColor: "#9F9F9F",
            },
            whiteSpace: "nowrap",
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
        },
        paper: {
          boxShadow: "0px 3px 6px #0000001F",
          display: "flex",
          flexDirection: "column",
          width: "23%",
          borderRadius: "20px",
          height: "100vh",
          overflowY: "auto",
        },
        getTabStyle: (isSelected) => ({
          fontSize: "13px",
          fontWeight: 500,
          borderBottom: 1,
          borderColor: "divider",
          backgroundColor: isSelected ? "rgba(0,163,152, 0.1)" : "#FFFFFF",
          justifyContent: "flex-end",
          display: "flex",
          flexDirection: "row-reverse",
          textTransform: "capitalize",
          whiteSpace: "nowrap",
          maxWidth: "100%",
        }),
        tabContent: {
          boxShadow: "0px 3px 6px #0000001F",
          display: "flex",
          flexDirection: "column",
          width: "77%",
          borderRadius: "20px",
          height: "100vh",
          overflowY: "auto",
        },
        boxStyle: {
          display: "flex",
          alignItems: "center",
          width: "100%",
          justifyContent: 'space-between',
          borderBottom: "2px solid #ddd",
          padding: "16px",
          marginBottom: "15px"
        },
        heading: {
          px: 2,
          fontWeight: 500,
          py: 2,
          borderBottom: "2px solid #ddd",
          fontSize: "13px",
        },
        tabStyle: {
          borderRight: 1,
          borderColor: "divider",
          justifyContent: "flex-start",
        },
      };
    return(
    <>
        <Box sx={styles.boxStyle}>
            <Typography sx={{ fontSize: "23px", fontWeight: "500" }}>
                Reset Password
            </Typography>
            <Box
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
            }}
            >
                <Button
                    variant="contained"
                    sx={styles.buttonStyle2}
                    // onClick={() => setModalOpen(!modalOpen)}
                >
                  Forgot password
                </Button>
                <Button
                    variant="contained"
                    sx={styles.buttonStyle}
                    // onClick={() => setModalOpen(!modalOpen)}
                >
                  Update password
                </Button>
                <button> </button>
            </Box>
        </Box>
    <Box sx={{px:2, pb:1}}>
        <EditableInput
            label="Old Password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            required={true}
            type="password"
          />
          <EditableInput
            label="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required={true}
            type="password"
          />
          
          <EditableInput
            label="Confirm New Password"
            value={confirmNewPassword}
            onChange={(e) => setConfirmNewPasssword(e.target.value)}
            required={true}
            type="password"
          />
    </Box>
    </>
    )
}

export default ResetPassword