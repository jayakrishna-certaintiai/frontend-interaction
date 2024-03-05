import React from "react";
import {
  Modal,
  Button,
  Box,
  Typography,
  Paper,
  InputBase,
} from "@mui/material";
import InputBox from "../Common/InputBox";
import { useFormik } from "formik";
import * as yup from "yup";

const validationSchema = yup.object({
  oldPassword: yup
    .string("Enter your old password")
    .required("Old Password is required"),
  newPassword: yup
    .string("Enter your new password")
    .required("new password is required"),
  retypedNewPassword: yup
    .string("Enter your new password")
    .required("new password is required"),
});

const styles = {
  paperStyle: {
    boxShadow: "0px 3px 6px #0000001F",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    borderRadius: "20px",
    margin: "auto",
    width: 300,
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  },
  titleStyle: {
    borderBottom: "1px solid #E4E4E4",
    px: 2.5,
    textAlign: "left",
    fontWeight: 600,
    fontSize: "13px",
    py: 1,
  },
  buttonStyle: {
    mr: 1,
    borderRadius: "20px",
    textTransform: "capitalize",
    backgroundColor: "#9F9F9F",
    "&:hover": { backgroundColor: "#9F9F9F" },
  },
  uploadButtonStyle: {
    borderRadius: "20px",
    textTransform: "capitalize",
    backgroundColor: "#00A398",
    "&:hover": { backgroundColor: "#00A398" },
  },
  modalStyle: {
    display: "flex",
  },
  buttonBox: {
    // mt: 1,
    display: "flex",
    justifyContent: "flex-end",
    px: 2,
    mb: 2,
  },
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
  sectionStyle: { fontWeight: 600, px: 2, cursor: "pointer" },
  inputBase: {
    borderRadius: "20px",
    height: "40px",
    border: "1px solid #E4E4E4",
    pl: 1,
    mb: 0.5,
    width: "300px",
  },
};

const ResetPasswordModal = ({ open, handleClose }) => {
  const formik = useFormik({
    initialValues: {
      Email: "",
      Password: "",
    },

    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });
  return (
    <Modal open={open} sx={styles.modalStyle}>
      <Paper sx={styles.paperStyle}>
        <Typography variant="h6" sx={styles.titleStyle}>
          Reset Password
        </Typography>
        <Box sx={{ p: 2 }}>
          <InputBox label="Old Password" name="oldPassword" formik={formik} />
          <InputBox label="New Password" name="newPassword" formik={formik} />
          <InputBox
            label="Retype New Password"
            name="retypedNewPassword"
            formik={formik}
          />
        </Box>
        <Box sx={styles.buttonBox}>
          {/* <Button
            variant="contained"
            sx={styles.buttonStyle}
            onClick={handleClose}
          >
            Cancel
          </Button> */}
          <Button
            variant="contained"
            sx={styles.uploadButtonStyle}
            // onClick={handleAddContact}
          >
            Reset
          </Button>
        </Box>
      </Paper>
    </Modal>
  );
};

export default ResetPasswordModal;
