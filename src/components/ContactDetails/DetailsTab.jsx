import React, { useContext, useEffect, useState } from "react";
import {
  // Button,
  InputBase,
  InputLabel,
  Box,
  TextField,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import UpdationDetails from "../Common/UpdationDetails";
import GeneralDetails from "./DetailsTab/GeneralDetails";
import ContactSection from "./DetailsTab/ContactSection";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";
import { ClientContext } from "../../context/ClientContext";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import toast, { Toaster } from "react-hot-toast";

const styles = {
  paperStyle: {
    boxShadow: "0px 3px 6px #0000001F",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    boxShadow: 3,
    borderRadius: "20px",
    margin: "auto",
    maxWidth: "90%",
    width: 700,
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
    borderBottom: "1px solid #E4E4E4",
  },
  flexBoxItem: {
    display: "flex",
    justifyContent: "space-between",
    mt: 1,
    gap: 2,
    px: 1,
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
};

function DetailsTab({ data, latestUpdateTime, modifiedBy, getAllData }) {
  const [detailsVisible, setDetailsVisible] = useState(false);
  const [detailsVisible2, setDetailsVisible2] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [errors, setErrors] = useState({});
  const { clientData } = useContext(ClientContext);

  const [editedValues, setEditedValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    companyName: "",
    employeeTitle: "",
    language: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",
    zipcode: "",
    description: "",
  });

  useEffect(() => {
    setEditedValues({
      firstName: data?.firstName,
      lastName: data?.lastName,
      email: data?.email,
      companyName: data?.companyName,
      employeeTitle: data?.employeeTitle,
      language: data?.language,
      phone: data?.phone,
      address: data?.address,
      city: data?.city,
      state: data?.state,
      country: data?.country,
      zipcode: data?.zipcode,
      description: data?.overview,
    });
  }, [data]);

  const handleChange = (field, value) => {
    setEditedValues((prevValues) => ({
      ...prevValues,
      [field]: value,
    }));
  };

  const handleEditClick = async () => {
    let newErrors = {};

    if (!editedValues.firstName.trim())
      newErrors.firstName = "First Name is required.";
    if (!editedValues.lastName.trim())
      newErrors.lastName = "Last Name is required.";
    if (!editedValues.companyName.trim())
      newErrors.companyName = "Client Name is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editMode) {
      toast.promise(
        (async () => {
          try {
            const response = await axios.put(
              `${BaseURL}/api/v1/contacts/${localStorage.getItem(
                "userid"
              )}/1/update-contact/${data?.contactId}`,
              editedValues
            );
            setErrors({});
            return response;
          } catch (error) {
            console.error(
              "Error eith OTP initiation for forgot Password",
              error.response?.data || "Something went wrong"
            );
            throw error.response
              ? error.response
              : new Error("Network or server error");
          } finally {
            setEditMode(false);
            getAllData();
          }
        })(),
        {
          loading: "Updating Contact",
          success: (response) =>
            response.data.message || "Conatct updated successfully",
          error: (response) => {
            return response.data?.message || "Failed to update contact.";
          },
        }
      );
    } else {
      setEditMode(true);
    }
  };
  console.log("clientData:", clientData);
  return (
    <Box sx={{ borderTop: "1px solid #E4E4E4" }}>
      <UpdationDetails
        edit={editMode}
        handleEditClick={handleEditClick}
        latestUpdateTime={latestUpdateTime}
        modifiedBy={modifiedBy}
        isAuth={useHasAccessToFeature("F034", "P000000001")}
      />
      <Box sx={styles.flexBox}>
        <GeneralDetails
          data={editedValues}
          editMode={editMode}
          handleChange={handleChange}
          errors={errors}
        />
      </Box>

      {/* Contact */}
      <Box sx={styles.flexBox}>
        <Typography
          sx={styles.sectionStyle}
          onClick={() => setDetailsVisible(!detailsVisible)}
        >
          <ExpandMoreIcon
            sx={{
              ...styles.expandMoreIcon,
              transform: detailsVisible ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
          Contact
        </Typography>
        {detailsVisible && (
          <>
            <ContactSection
              data={editedValues}
              editMode={editMode}
              handleChange={handleChange}
            />
          </>
        )}
      </Box>

      {/* Additional Details */}
      <Box sx={{ ...styles.flexBox, border: "none", mb: 2 }}>
        <Typography
          sx={styles.sectionStyle}
          onClick={() => setDetailsVisible2(!detailsVisible2)}
        >
          <ExpandMoreIcon
            sx={{
              ...styles.expandMoreIcon,
              transform: detailsVisible2 ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
          Additional Details
        </Typography>
        {detailsVisible2 && (
          <Box sx={{ px: 2, mt: 1 }}>
            <InputLabel sx={styles.label}>Description</InputLabel>
            <TextField
              multiline
              rows={1}
              sx={{ width: "100%" }}
              InputProps={{
                style: {
                  borderRadius: "20px",
                },
              }}
              name="description"
              value={data?.description || ""}
              disabled={!editMode}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </Box>
        )}
      </Box>

      {/* <Box sx={styles.buttonBox}>
          <Button
            variant="contained"
            sx={styles.buttonStyle}
            // onClick={handleClose}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            sx={styles.uploadButtonStyle}
            // onClick={handleAddContact}
          >
            Add Contact
          </Button>
        </Box> */}
      <Toaster />
    </Box>
  );
}

export default DetailsTab;
