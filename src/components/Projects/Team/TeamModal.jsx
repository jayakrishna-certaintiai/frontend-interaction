import {
  Box,
  Button,
  InputLabel,
  Modal,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import { default as React } from "react";
import * as yup from "yup";
import InputBox from "../../Common/InputBox";

const validationSchema = yup.object({
  projectName: yup
    .string("Enter your Project Name")
    .required("Project Name is required"),
  projectId: yup
    .string("Enter your Project Id")
    .required("Project Id is required"),
});
const styles = {
  paperStyle: {
    boxShadow: "0px 3px 6px #0000001F",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    borderRadius: "20px",
    margin: "auto",
    maxWidth: "90%",
    width: 680,
    maxHeight: "90vh",
    overflowY: "auto",
    scrollbarWidth: "none", // For Firefox
    msOverflowStyle: "none", // For Internet Explorer 10+
    "&::-webkit-scrollbar": {
      display: "none", // For WebKit browsers like Chrome and Safari
    },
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
    mt: 1,
    display: "flex",
    justifyContent: "flex-end",
    px: 2,
    mb: 2,
  },
  flexBox: {
    display: "flex",
    flexDirection: "column",
    // borderBottom: "1px solid #E4E4E4",
  },
  flexBoxItem: {
    display: "flex",
    // justifyContent: "space-between",
    mt: 1,
    gap: 3,
    px: 2,
  },
  label: {
    color: "#404040",
    fontSize: "13px",
    mb:-2.5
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

const TeamModal = ({ open, handleClose }) => {
  const addTeamFormik = useFormik({
    initialValues: {
      projectRole: "Developer",
      status: "active",
      startDate: "2023-11-23",
      EndDate: "2024-11-23",
      phone: "9876543210",
      contactFirstName: "Raunak",
      contactLastName: "Garg",
      contactTitle: "Tech Consultant",
      contactEmail: "raunak.garg@algo8.ai",
      companyName: "BlackRock",
      pickContact: "contact",
      language: "English",
      address: "address",
      city: "city",
      state: "state",
      country: "country",
      zip: "zip",
    },

    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });
  return (
    <Modal open={open} onClose={handleClose} sx={styles.modalStyle}>
      <Paper sx={styles.paperStyle}>
        <Typography variant="h6" sx={styles.titleStyle}>
          Add New Team Member
        </Typography>
        <form>
          <Box sx={styles.flexBox}>
            <Typography sx={{ fontWeight: 600, px: 2 }}>General</Typography>
            <Box sx={styles.flexBoxItem}>
              <InputBox
                label="First Name"
                name="contactFirstName"
                formik={addTeamFormik}
                required={true}
              />
              <InputBox
                label="Last Name"
                name="contactLastName"
                formik={addTeamFormik}
                required={true}
              />
              <InputBox
                label="Pick a Contact"
                name="pickContact"
                formik={addTeamFormik}
                required={true}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <InputBox
                label="Company"
                name="companyName"
                formik={addTeamFormik}
                required={true}
              />
              <InputBox
                label="Title"
                name="contactEmail"
                formik={addTeamFormik}
              />
              <InputBox
                label="Role"
                name="projectRole"
                formik={addTeamFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <InputBox
                label="Email Address"
                name="contactEmail"
                formik={addTeamFormik}
                required={true}
              />
              <InputBox
                label="Preferred Language"
                name="language"
                formik={addTeamFormik}
              />
              <InputBox
                label="Preferred Language"
                name="language"
                formik={addTeamFormik}
                display="none"
              />
            </Box>
          </Box>
          {/* Contact */}
          <Box sx={styles.flexBox}>
            <Typography sx={{ fontWeight: 600, px: 2 }}>Contact</Typography>

            <Box sx={styles.flexBoxItem}>
              <InputBox label="Phone" name="phone" formik={addTeamFormik} />
              <InputBox
                label="Address Line"
                name="address"
                formik={addTeamFormik}
              />
              <InputBox label="City" name="city" formik={addTeamFormik} />
            </Box>
            <Box sx={styles.flexBoxItem}>
              <InputBox label="State" name="state" formik={addTeamFormik} />
              <InputBox label="Country" name="country" formik={addTeamFormik} />
              <InputBox label="Zip Code" name="zip" formik={addTeamFormik} />
            </Box>
          </Box>
          <Box sx={styles.flexBox}>
            <Typography sx={{ fontWeight: 600, px: 2 }}>
              Additional Details
            </Typography>
            <Box sx={{...styles.flexBoxItem, flexDirection:"column"}}>
              <InputLabel sx={styles.label}>Description</InputLabel>
              <TextField 
                multiline
                rows={1}
                // sx={{ width: "100%" }}
                InputProps={{
                  style: {
                    borderRadius: "20px",
                  },
                }}
                name="description"
                // value={contactData.description}
                // onChange={handleChange}
              />
            </Box>
          </Box>

          <Box sx={styles.buttonBox}>
            <Button
              variant="contained"
              sx={styles.buttonStyle}
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              type="submit"
              sx={styles.uploadButtonStyle}
            >
              Add New Team Member
            </Button>
          </Box>
        </form>
      </Paper>
    </Modal>
  );
};

export default TeamModal;
